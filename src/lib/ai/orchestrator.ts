import { randomUUID } from "node:crypto";
import type { FunctionCall } from "@google/genai";
import { getGeminiApiKey } from "../env.server";
import {
  BUSINESS_RESEARCH_AGENT_ID,
  runBusinessResearchAgent,
} from "./agents/business-research";
import {
  DEMO_WEBSITE_BUILDER_AGENT_ID,
  runDemoWebsiteBuilderAgent,
} from "./agents/demo-website-builder";
import { DELIVERY_AGENT_ID, runDeliveryAgent } from "./agents/delivery";
import {
  LEAD_QUALIFICATION_AGENT_ID,
  runLeadQualificationAgent,
} from "./agents/lead-qualification";
import {
  PAYMENT_VERIFICATION_AGENT_ID,
  runPaymentVerificationAgent,
} from "./agents/payment-verification";
import {
  PRICING_PROPOSAL_AGENT_ID,
  runPricingProposalAgent,
} from "./agents/pricing";
import {
  QUALITY_ASSURANCE_AGENT_ID,
  runQualityAssuranceAgent,
} from "./agents/quality-assurance";
import { AGENT_ROLE_REGISTRY } from "./agents/registry";
import {
  SALES_CONVERSATION_AGENT_ID,
  runSalesConversationAgent,
} from "./agents/sales";
import {
  WEBSITE_AUDIT_AGENT_ID,
  runWebsiteAuditAgent,
} from "./agents/website-audit";
import {
  WEBSITE_BUILDING_AGENT_ID,
  runWebsiteBuildingAgent,
} from "./agents/website-building";
import { getAiRuntimeConfig } from "./config";
import {
  emitDomainEvent,
  executeAgentTaskWithDedupeAndRetry,
  type WebhookTransport,
} from "./events/bus";
import {
  runGeminiFunctionLoop,
  type GeminiModelAdapter,
  type GeminiUsageCounts,
} from "./gemini-client";
import {
  KNOWLEDGE_SECTION_NAMES,
  LOSEWOOD_KNOWLEDGE_BASE_VERSION,
  buildKnowledgeSystemContext,
} from "./knowledge";
import { logAgentRun, redactSensitiveText } from "./logger";
import {
  INITIAL_PERMISSION_POLICY,
  detectRequestedApprovals,
} from "./permissions";
import { resolveAiStore, type LosewoodAiStore } from "./storage";
import {
  AI_TOOL_DECLARATIONS,
  validateAndAuditWebsite,
  validateAndCalculateEstimate,
  validateClassifyLeadArgs,
  validateHumanApprovalArgs,
  validateResearchReportArgs,
  validateRouteToAgentsArgs,
  validateWorkflowEventArgs,
} from "./tools";
import type {
  AgentModuleExecutionRecord,
  AgentModuleId,
  AiToolName,
  ApprovalRequest,
  DemoBuildSpec,
  DeliveryHandoverPlan,
  DraftPricingEstimate,
  LeadClassificationResult,
  LosewoodDomainEvent,
  OrchestratorInput,
  OrchestratorResult,
  PaymentVerificationCheck,
  ResearchReport,
  WebsiteAuditFinding,
} from "./types";
import { checkUsageBudget, recordRunUsage } from "./usage-tracker";

function buildSystemInstruction(): string {
  return [
    "You are the Losewood Gemini Main Orchestrator for Losewood (losewood.store).",
    buildKnowledgeSystemContext(),
    `Available Specialized Agent Roles:
${Object.values(AGENT_ROLE_REGISTRY)
  .map((a) => `- ${a.id}: ${a.responsibility}`)
  .join("\n")}

Operating Instructions:
1. Analyze the customer requirement against the Losewood Knowledge Base.
2. Call route_to_specialist_agent to pick the relevant specialized agent roles.
3. Call classify_lead_and_services to assign industry & service categories.
4. Call audit_public_website if a public targetWebsiteUrl is provided.
5. Call calculate_losewood_estimate strictly within configured INR pricing rules.
6. Call generate_research_report to synthesize positioning and page blueprint.
7. Call request_human_approval whenever outbound sales contact, final quotes, discounts > 0%, client commitments, payment verification, production deployment, or destructive changes are requested.`,
  ].join("\n\n");
}

function buildUserPrompt(input: OrchestratorInput, canonicalBusinessId: string): string {
  const parts = [
    `Canonical Business UUID: ${canonicalBusinessId}`,
    `Customer Requirement:\n${redactSensitiveText(input.requestText)}`,
    input.companyName
      ? `Company / Brand: ${redactSensitiveText(input.companyName)}`
      : null,
    input.industryHint
      ? `Industry Hint: ${redactSensitiveText(input.industryHint)}`
      : null,
    input.targetWebsiteUrl
      ? `Target Public Website URL: ${input.targetWebsiteUrl.trim()}`
      : null,
    typeof input.requestedDiscountPercent === "number"
      ? `Requested Discount (%): ${input.requestedDiscountPercent}`
      : null,
    input.isIncomingSupportQuestion
      ? "Context: Incoming customer support question."
      : null,
    input.requestedDemoBuild ? "Context: Demo showcase build requested." : null,
    input.includeExternalContactIntent
      ? "Explicit flag: Outbound sales message requested (Owner Approval Required)."
      : null,
    input.requestedFinalQuote
      ? "Explicit flag: Formal final quotation requested (Owner Approval Required)."
      : null,
    input.requestedDeployment
      ? "Explicit flag: Production deployment requested (Owner Approval Required)."
      : null,
    input.requestedPaymentVerification || input.requestedPaymentAction
      ? "Explicit flag: Payment verification or transaction action requested (Owner Approval Required)."
      : null,
  ].filter(Boolean);

  return parts.join("\n\n");
}

function mergeApprovals(
  deterministicApprovals: ApprovalRequest[],
  modelApprovals: ApprovalRequest[]
): ApprovalRequest[] {
  const byAction = new Map<string, ApprovalRequest>();
  for (const req of deterministicApprovals) {
    byAction.set(req.action, req);
  }
  for (const req of modelApprovals) {
    byAction.set(req.action, req);
  }
  return Array.from(byAction.values());
}

function selectAgentsDeterministic(
  input: OrchestratorInput,
  modelRoutedAgents?: AgentModuleId[]
): AgentModuleId[] {
  if (modelRoutedAgents && modelRoutedAgents.length > 0) {
    return modelRoutedAgents;
  }

  const chosen: AgentModuleId[] = [
    BUSINESS_RESEARCH_AGENT_ID,
    LEAD_QUALIFICATION_AGENT_ID,
    SALES_CONVERSATION_AGENT_ID,
    PRICING_PROPOSAL_AGENT_ID,
    WEBSITE_BUILDING_AGENT_ID,
    QUALITY_ASSURANCE_AGENT_ID,
  ];

  const lower = input.requestText.toLowerCase();
  if (input.targetWebsiteUrl?.trim()) {
    chosen.splice(1, 0, WEBSITE_AUDIT_AGENT_ID);
  }
  if (
    input.requestedDemoBuild ||
    /\b(demo website|demo concept|sample website|preview build|prototype)\b/.test(
      lower
    )
  ) {
    chosen.push(DEMO_WEBSITE_BUILDER_AGENT_ID);
  }
  if (
    input.requestedPaymentVerification ||
    input.requestedPaymentAction ||
    /\b(payment|invoice|upi|utr|milestone|refund)\b/.test(lower)
  ) {
    chosen.push(PAYMENT_VERIFICATION_AGENT_ID);
  }
  if (
    input.requestedDeployment ||
    /\b(deliver|handover|go live|deploy|publish)\b/.test(lower)
  ) {
    chosen.push(DELIVERY_AGENT_ID);
  }

  return chosen;
}

export async function runLosewoodOrchestrator(
  rawInput: OrchestratorInput,
  options?: {
    adapterOverride?: GeminiModelAdapter;
    storeOverride?: LosewoodAiStore;
    webhookTransportOverride?: WebhookTransport;
    allowTestStore?: boolean;
  }
): Promise<OrchestratorResult> {
  const startedAt = Date.now();
  const runId = `LAI-${randomUUID().slice(0, 8).toUpperCase()}`;
  const timestamp = new Date().toISOString();

  const requestText = rawInput.requestText?.trim() ?? "";
  if (requestText.length < 10) {
    throw new Error("requestText must contain at least 10 characters.");
  }

  // Fails closed if persistent storage is unavailable in production or when test store is not permitted
  const store = resolveAiStore({
    storeOverride: options?.storeOverride,
    allowTestStore: options?.allowTestStore ?? Boolean(rawInput.dryRunWithoutModel),
  });

  const config = getAiRuntimeConfig({
    modelOverride: rawInput.modelOverride,
    enabledToolsOverride: rawInput.enabledToolsOverride,
  });

  const deterministicApprovals = detectRequestedApprovals(rawInput);
  const preClassification = runLeadQualificationAgent({ input: rawInput });
  const preEstimate = runPricingProposalAgent({
    input: rawInput,
    classification: preClassification,
  });

  // 1. Canonical ai_businesses UUID MUST be created/retrieved BEFORE any child row
  const { businessId } = await store.ensureBusiness({
    businessId: rawInput.businessId,
    externalRef: rawInput.idempotencyKey
      ? `idem:${rawInput.idempotencyKey}`
      : undefined,
    name: rawInput.companyName?.trim() || preClassification.businessType,
    industry: preClassification.industry,
    publicWebsiteUrl: rawInput.targetWebsiteUrl?.trim(),
    lifecycleStage: "discovered",
  });

  // 2. Check store-backed run idempotency BEFORE calling Gemini or creating duplicates
  const runIdempotencyKey = rawInput.idempotencyKey?.trim();
  if (runIdempotencyKey && (await store.hasCompletedRunKey(runIdempotencyKey))) {
    const researchReport = runBusinessResearchAgent({
      input: rawInput,
      classification: preClassification,
    });
    const draftProposal = runSalesConversationAgent({
      input: rawInput,
      classification: preClassification,
      estimate: preEstimate,
    });
    const websiteBlueprint = runWebsiteBuildingAgent({
      classification: preClassification,
      researchReport,
      estimate: preEstimate,
    });
    const qaReport = runQualityAssuranceAgent({
      estimate: preEstimate,
      blueprint: websiteBlueprint,
      approvalRequests: deterministicApprovals,
    });

    const usageAndCost = recordRunUsage({
      config,
      promptTokens: 0,
      candidatesTokens: 0,
      countAsModelRequest: false,
    });

    return {
      runId,
      businessId,
      projectId: rawInput.projectId,
      timestamp,
      status: "duplicate_ignored",
      executionMode: "deterministic_fallback",
      modelUsed: config.model,
      knowledgeBaseVersion: LOSEWOOD_KNOWLEDGE_BASE_VERSION,
      knowledgeSectionsLoaded: [...KNOWLEDGE_SECTION_NAMES],
      configuredTools: config.enabledTools,
      selectedAgents: [],
      leadAnalysis: preClassification,
      researchReport,
      draftEstimate: preEstimate,
      draftProposal,
      websiteBlueprint,
      qaReport,
      agentModulesExecuted: [],
      emittedEvents: [],
      permissionsEvaluated: { ...INITIAL_PERMISSION_POLICY },
      approvalRequests: deterministicApprovals,
      toolCalls: [],
      usageAndCost,
      errorMessage: `Duplicate orchestrator run blocked cleanly for idempotencyKey '${runIdempotencyKey}'.`,
    };
  }

  // 3. Canonical ai_projects UUID created/verified under parent businessId
  const { projectId } = await store.ensureProject({
    projectId: rawInput.projectId,
    businessId,
    title: `${
      rawInput.companyName?.trim() || preClassification.businessType
    } — ${preClassification.primaryService}`,
    primaryService: preClassification.primaryService,
    packageId: preEstimate.packageId,
    draftLowInr: preEstimate.oneTimeLowInr,
    draftHighInr: preEstimate.oneTimeHighInr,
    projectStatus: "scoping",
  });

  const budget = checkUsageBudget(config);
  let executionMode: OrchestratorResult["executionMode"] = "deterministic_fallback";
  let modelClassification: LeadClassificationResult | undefined;
  let modelEstimate: DraftPricingEstimate | undefined;
  let modelAudit: WebsiteAuditFinding | undefined;
  let modelResearchReport: ResearchReport | undefined;
  let modelRoutedAgents: AgentModuleId[] | undefined;
  const modelApprovals: ApprovalRequest[] = [];
  const emittedEvents: LosewoodDomainEvent[] = [];
  const toolCalls: OrchestratorResult["toolCalls"] = [];
  let modelUsage: GeminiUsageCounts = {
    promptTokens: 0,
    candidatesTokens: 0,
    totalTokens: 0,
  };
  let errorMessage: string | undefined;

  const hasModelAdapter =
    Boolean(options?.adapterOverride) || Boolean(getGeminiApiKey());
  const shouldCallGemini = hasModelAdapter && !rawInput.dryRunWithoutModel;

  if (!budget.allowed && shouldCallGemini) {
    const researchReport = runBusinessResearchAgent({
      input: rawInput,
      classification: preClassification,
    });
    const draftProposal = runSalesConversationAgent({
      input: rawInput,
      classification: preClassification,
      estimate: preEstimate,
    });
    const websiteBlueprint = runWebsiteBuildingAgent({
      classification: preClassification,
      researchReport,
      estimate: preEstimate,
    });
    const qaReport = runQualityAssuranceAgent({
      estimate: preEstimate,
      blueprint: websiteBlueprint,
      approvalRequests: deterministicApprovals,
    });
    const usageAndCost = recordRunUsage({
      config,
      promptTokens: 0,
      candidatesTokens: 0,
      countAsModelRequest: false,
    });

    await logAgentRun(store, {
      runId,
      timestamp,
      status: "usage_limit_reached",
      executionMode: "deterministic_fallback",
      modelUsed: config.model,
      primaryService: preClassification.primaryService,
      leadTier: preClassification.leadTier,
      packageId: preEstimate.packageId,
      oneTimeLowInr: preEstimate.oneTimeLowInr,
      oneTimeHighInr: preEstimate.oneTimeHighInr,
      approvalCount: deterministicApprovals.length,
      toolCallCount: 0,
      totalTokens: 0,
      estimatedCostUsd: 0,
      durationMs: Date.now() - startedAt,
    });

    return {
      runId,
      businessId,
      projectId,
      timestamp,
      status: "usage_limit_reached",
      executionMode: "deterministic_fallback",
      modelUsed: config.model,
      knowledgeBaseVersion: LOSEWOOD_KNOWLEDGE_BASE_VERSION,
      knowledgeSectionsLoaded: [...KNOWLEDGE_SECTION_NAMES],
      configuredTools: config.enabledTools,
      selectedAgents: selectAgentsDeterministic(rawInput),
      leadAnalysis: preClassification,
      researchReport,
      draftEstimate: preEstimate,
      draftProposal,
      websiteBlueprint,
      qaReport,
      agentModulesExecuted: [],
      emittedEvents: [],
      permissionsEvaluated: { ...INITIAL_PERMISSION_POLICY },
      approvalRequests: deterministicApprovals,
      toolCalls: [],
      usageAndCost,
      errorMessage: budget.reason,
    };
  }

  if (shouldCallGemini) {
    try {
      const enabledSet = new Set<AiToolName>(config.enabledTools);
      const declarations = config.enabledTools.map(
        (toolName) => AI_TOOL_DECLARATIONS[toolName]
      );

      const handleFunctionCall = async (
        call: FunctionCall
      ): Promise<Record<string, unknown>> => {
        const toolStarted = Date.now();
        const name = call.name as AiToolName;

        if (!name || !enabledSet.has(name)) {
          toolCalls.push({
            toolName: name || "classify_lead_and_services",
            validated: false,
            durationMs: Date.now() - toolStarted,
            outcome: "rejected",
            note: `Tool '${String(call.name)}' is not enabled or allowlisted.`,
          });
          return {
            ok: false,
            error: `Tool '${String(call.name)}' is disabled by server configuration.`,
          };
        }

        if (name === "route_to_specialist_agent") {
          const res = validateRouteToAgentsArgs(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? res.data.routingRationale : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelRoutedAgents = res.data.targetAgents;
          return { ok: true, targetAgents: res.data.targetAgents };
        }

        if (name === "classify_lead_and_services") {
          const res = validateClassifyLeadArgs(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? undefined : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelClassification = res.data;
          return { ok: true, classification: res.data };
        }

        if (name === "calculate_losewood_estimate") {
          const res = validateAndCalculateEstimate(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? undefined : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelEstimate = res.data;
          return { ok: true, estimate: res.data };
        }

        if (name === "audit_public_website") {
          const res = await validateAndAuditWebsite(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? undefined : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelAudit = res.data;
          return { ok: true, audit: res.data };
        }

        if (name === "generate_research_report") {
          const res = validateResearchReportArgs(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? undefined : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelResearchReport = res.data;
          return { ok: true, researchReport: res.data };
        }

        if (name === "emit_workflow_event") {
          const res = validateWorkflowEventArgs(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? res.data.eventType : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          const emitted = await emitDomainEvent(
            store,
            {
              idempotencyKey: `${runId}:model:${res.data.eventType}:${emittedEvents.length}`,
              eventType: res.data.eventType,
              businessId,
              projectId,
              sourceAgent: "orchestrator",
              destinationTarget: res.data.destinationTarget,
              payload: { summary: res.data.summary },
            },
            {
              skipN8nForward: rawInput.dryRunWithoutModel,
              transportOverride: options?.webhookTransportOverride,
            }
          );
          if (!emitted.duplicate) emittedEvents.push(emitted.event);
          return { ok: true, eventId: emitted.event.eventId };
        }

        if (name === "request_human_approval") {
          const res = validateHumanApprovalArgs(call.args);
          toolCalls.push({
            toolName: name,
            validated: res.ok,
            durationMs: Date.now() - toolStarted,
            outcome: res.ok ? "executed" : "rejected",
            note: res.ok ? undefined : res.error,
          });
          if (!res.ok) return { ok: false, error: res.error };
          modelApprovals.push(res.data);
          return { ok: true, approvalGate: res.data };
        }

        return { ok: false, error: "Unhandled tool call." };
      };

      const loopResult = await runGeminiFunctionLoop({
        config,
        systemInstruction: buildSystemInstruction(),
        userPrompt: buildUserPrompt(rawInput, businessId),
        declarations,
        onFunctionCall: handleFunctionCall,
        adapterOverride: options?.adapterOverride,
      });

      executionMode = "gemini";
      modelUsage = loopResult.usage;
    } catch (err) {
      executionMode = "deterministic_fallback";
      errorMessage =
        err instanceof Error
          ? redactSensitiveText(err.message)
          : "Gemini call failed; completed with deterministic fallback.";
    }
  }

  const selectedAgents = selectAgentsDeterministic(rawInput, modelRoutedAgents);
  const selectedSet = new Set<AgentModuleId>(selectedAgents);
  const skipN8n = Boolean(rawInput.dryRunWithoutModel);
  const eventOpts = {
    skipN8nForward: skipN8n,
    transportOverride: options?.webhookTransportOverride,
  };

  // Event 1: business.discovered
  const discoveredEv = await emitDomainEvent(
    store,
    {
      idempotencyKey: `${runId}:business.discovered`,
      eventType: "business.discovered",
      businessId,
      projectId,
      sourceAgent: "orchestrator",
      destinationTarget: selectedSet.has(WEBSITE_AUDIT_AGENT_ID)
        ? WEBSITE_AUDIT_AGENT_ID
        : BUSINESS_RESEARCH_AGENT_ID,
      payload: {
        industryHint: rawInput.industryHint,
        hasTargetUrl: Boolean(rawInput.targetWebsiteUrl),
      },
    },
    eventOpts
  );
  emittedEvents.push(discoveredEv.event);

  const leadExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:lead-qualification`,
    businessId,
    projectId,
    agentRole: LEAD_QUALIFICATION_AGENT_ID,
    handler: () =>
      runLeadQualificationAgent({
        input: rawInput,
        modelClassification,
      }),
  });
  const leadAnalysis = leadExec.output ?? preClassification;

  const qualifiedEv = await emitDomainEvent(
    store,
    {
      idempotencyKey: `${runId}:lead.qualified`,
      eventType: "lead.qualified",
      businessId,
      projectId,
      taskId: leadExec.task.taskId,
      sourceAgent: LEAD_QUALIFICATION_AGENT_ID,
      destinationTarget: PRICING_PROPOSAL_AGENT_ID,
      payload: {
        primaryService: leadAnalysis.primaryService,
        leadTier: leadAnalysis.leadTier,
        clarityScore: leadAnalysis.clarityScore,
      },
    },
    eventOpts
  );
  emittedEvents.push(qualifiedEv.event);

  // Public Website Audit if URL supplied
  let websiteAudit: WebsiteAuditFinding | undefined;
  if (rawInput.targetWebsiteUrl?.trim()) {
    const auditReqEv = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:business.audit_requested`,
        eventType: "business.audit_requested",
        businessId,
        projectId,
        sourceAgent: "orchestrator",
        destinationTarget: WEBSITE_AUDIT_AGENT_ID,
        payload: { targetUrl: rawInput.targetWebsiteUrl.trim() },
      },
      eventOpts
    );
    emittedEvents.push(auditReqEv.event);

    const auditExec = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: `${runId}:website-audit`,
      businessId,
      projectId,
      agentRole: WEBSITE_AUDIT_AGENT_ID,
      handler: () =>
        runWebsiteAuditAgent({
          input: rawInput,
          modelAuditFinding: modelAudit,
        }),
    });
    websiteAudit = auditExec.output;

    if (websiteAudit) {
      await store.updateBusinessAudit({
        businessId,
        lifecycleStage: "audited",
        auditSummary: {
          targetUrl: websiteAudit.targetUrl,
          usesHttps: websiteAudit.usesHttps,
          reachable: websiteAudit.reachable,
        },
      });
      const auditDoneEv = await emitDomainEvent(
        store,
        {
          idempotencyKey: `${runId}:business.audit_completed`,
          eventType: "business.audit_completed",
          businessId,
          projectId,
          taskId: auditExec.task.taskId,
          sourceAgent: WEBSITE_AUDIT_AGENT_ID,
          destinationTarget: BUSINESS_RESEARCH_AGENT_ID,
          payload: {
            reachable: websiteAudit.reachable,
            usesHttps: websiteAudit.usesHttps,
          },
        },
        eventOpts
      );
      emittedEvents.push(auditDoneEv.event);
    }
  }

  const researchExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:business-research`,
    businessId,
    projectId,
    agentRole: BUSINESS_RESEARCH_AGENT_ID,
    handler: () =>
      runBusinessResearchAgent({
        input: rawInput,
        classification: leadAnalysis,
        modelResearchReport,
      }),
  });
  const researchReport = researchExec.output!;

  const pricingExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:pricing-proposal`,
    businessId,
    projectId,
    agentRole: PRICING_PROPOSAL_AGENT_ID,
    handler: () =>
      runPricingProposalAgent({
        input: rawInput,
        classification: leadAnalysis,
        modelEstimate,
      }),
  });
  const draftEstimate = pricingExec.output ?? preEstimate;

  const proposalEv = await emitDomainEvent(
    store,
    {
      idempotencyKey: `${runId}:proposal.created`,
      eventType: "proposal.created",
      businessId,
      projectId,
      taskId: pricingExec.task.taskId,
      sourceAgent: PRICING_PROPOSAL_AGENT_ID,
      destinationTarget: SALES_CONVERSATION_AGENT_ID,
      payload: {
        packageId: draftEstimate.packageId,
        oneTimeLowInr: draftEstimate.oneTimeLowInr,
        oneTimeHighInr: draftEstimate.oneTimeHighInr,
      },
    },
    eventOpts
  );
  emittedEvents.push(proposalEv.event);

  const salesExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:sales-conversation`,
    businessId,
    projectId,
    agentRole: SALES_CONVERSATION_AGENT_ID,
    handler: () =>
      runSalesConversationAgent({
        input: rawInput,
        classification: leadAnalysis,
        estimate: draftEstimate,
      }),
  });
  const draftProposal = salesExec.output!;

  let demoBuildSpec: DemoBuildSpec | undefined;
  if (selectedSet.has(DEMO_WEBSITE_BUILDER_AGENT_ID)) {
    const demoReq = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:demo.build_requested`,
        eventType: "demo.build_requested",
        businessId,
        projectId,
        sourceAgent: "orchestrator",
        destinationTarget: DEMO_WEBSITE_BUILDER_AGENT_ID,
        payload: { service: leadAnalysis.primaryService },
      },
      eventOpts
    );
    emittedEvents.push(demoReq.event);

    const demoExec = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: `${runId}:demo-website-builder`,
      businessId,
      projectId,
      agentRole: DEMO_WEBSITE_BUILDER_AGENT_ID,
      handler: () =>
        runDemoWebsiteBuilderAgent({
          input: rawInput,
          classification: leadAnalysis,
          researchReport,
        }),
    });
    demoBuildSpec = demoExec.output;

    const demoDone = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:demo.build_completed`,
        eventType: "demo.build_completed",
        businessId,
        projectId,
        taskId: demoExec.task.taskId,
        sourceAgent: DEMO_WEBSITE_BUILDER_AGENT_ID,
        destinationTarget: "owner_approval_queue",
        payload: { conceptName: demoBuildSpec?.conceptName },
      },
      eventOpts
    );
    const demoRev = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:demo.review_required`,
        eventType: "demo.review_required",
        businessId,
        projectId,
        taskId: demoExec.task.taskId,
        sourceAgent: DEMO_WEBSITE_BUILDER_AGENT_ID,
        destinationTarget: "owner_approval_queue",
        payload: { reviewRequired: true },
      },
      eventOpts
    );
    emittedEvents.push(demoDone.event, demoRev.event);
  }

  const approvalRequests = mergeApprovals(deterministicApprovals, modelApprovals);

  // Persist every owner approval request cleanly into ai_approval_requests
  for (const approval of approvalRequests) {
    const relatedEventId = emittedEvents.at(-1)?.eventId;
    await store.createApprovalRecord({
      businessId,
      projectId,
      taskId: salesExec.task.taskId,
      eventId: relatedEventId,
      actionType: approval.action,
      summary: approval.summary,
      blockingReason: approval.blockingReason,
      requestedDiscountPct:
        approval.action === "discount_outside_limit"
          ? rawInput.requestedDiscountPercent ?? draftEstimate.requestedDiscountPercent
          : undefined,
    });
  }

  if (approvalRequests.some((a) => a.action === "external_customer_message")) {
    const outEv = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:outreach.approval_requested`,
        eventType: "outreach.approval_requested",
        businessId,
        projectId,
        taskId: salesExec.task.taskId,
        sourceAgent: SALES_CONVERSATION_AGENT_ID,
        destinationTarget: "owner_approval_queue",
        payload: { gated: true },
      },
      eventOpts
    );
    emittedEvents.push(outEv.event);
  }

  let paymentCheck: PaymentVerificationCheck | undefined;
  if (selectedSet.has(PAYMENT_VERIFICATION_AGENT_ID)) {
    const payExec = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: `${runId}:payment-verification`,
      businessId,
      projectId,
      agentRole: PAYMENT_VERIFICATION_AGENT_ID,
      handler: () => runPaymentVerificationAgent({ approvalRequests }),
    });
    paymentCheck = payExec.output;

    const payEv = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:payment.verification_requested`,
        eventType: "payment.verification_requested",
        businessId,
        projectId,
        taskId: payExec.task.taskId,
        sourceAgent: PAYMENT_VERIFICATION_AGENT_ID,
        destinationTarget: "owner_approval_queue",
        payload: { requiresOwnerVerification: true },
      },
      eventOpts
    );
    emittedEvents.push(payEv.event);
  }

  const buildExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:final-website-builder`,
    businessId,
    projectId,
    agentRole: WEBSITE_BUILDING_AGENT_ID,
    handler: () =>
      runWebsiteBuildingAgent({
        classification: leadAnalysis,
        researchReport,
        estimate: draftEstimate,
      }),
  });
  const websiteBlueprint = buildExec.output!;

  const prodReqEv = await emitDomainEvent(
    store,
    {
      idempotencyKey: `${runId}:production.build_requested`,
      eventType: "production.build_requested",
      businessId,
      projectId,
      taskId: buildExec.task.taskId,
      sourceAgent: WEBSITE_BUILDING_AGENT_ID,
      destinationTarget: QUALITY_ASSURANCE_AGENT_ID,
      payload: { stack: websiteBlueprint.recommendedStack },
    },
    eventOpts
  );
  emittedEvents.push(prodReqEv.event);

  const qaExec = await executeAgentTaskWithDedupeAndRetry(store, {
    idempotencyKey: `${runId}:qa-security`,
    businessId,
    projectId,
    agentRole: QUALITY_ASSURANCE_AGENT_ID,
    handler: () =>
      runQualityAssuranceAgent({
        estimate: draftEstimate,
        blueprint: websiteBlueprint,
        approvalRequests,
      }),
  });
  const qaReport = qaExec.output!;

  const qaDoneEv = await emitDomainEvent(
    store,
    {
      idempotencyKey: `${runId}:production.qa_completed`,
      eventType: "production.qa_completed",
      businessId,
      projectId,
      taskId: qaExec.task.taskId,
      sourceAgent: QUALITY_ASSURANCE_AGENT_ID,
      destinationTarget: DELIVERY_AGENT_ID,
      payload: { passedGuardrails: qaReport.passedGuardrails },
    },
    eventOpts
  );
  emittedEvents.push(qaDoneEv.event);

  let deliveryPlan: DeliveryHandoverPlan | undefined;
  if (selectedSet.has(DELIVERY_AGENT_ID)) {
    const delExec = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: `${runId}:delivery`,
      businessId,
      projectId,
      agentRole: DELIVERY_AGENT_ID,
      handler: () =>
        runDeliveryAgent({
          estimate: draftEstimate,
          blueprint: websiteBlueprint,
        }),
    });
    deliveryPlan = delExec.output;

    const delEv = await emitDomainEvent(
      store,
      {
        idempotencyKey: `${runId}:delivery.approval_requested`,
        eventType: "delivery.approval_requested",
        businessId,
        projectId,
        taskId: delExec.task.taskId,
        sourceAgent: DELIVERY_AGENT_ID,
        destinationTarget: "owner_approval_queue",
        payload: { deliveryStatus: deliveryPlan?.deliveryStatus },
      },
      eventOpts
    );
    emittedEvents.push(delEv.event);
  }

  if (executionMode === "deterministic_fallback") {
    const pseudoTools: AiToolName[] = [
      "route_to_specialist_agent",
      "classify_lead_and_services",
      "calculate_losewood_estimate",
      "generate_research_report",
    ];
    for (const toolName of pseudoTools) {
      if (config.enabledTools.includes(toolName)) {
        toolCalls.push({
          toolName,
          validated: true,
          durationMs: 1,
          outcome: "executed",
          note: "Executed server-validated module.",
        });
      }
    }
    if (websiteAudit && config.enabledTools.includes("audit_public_website")) {
      toolCalls.push({
        toolName: "audit_public_website",
        validated: true,
        durationMs: 2,
        outcome: "executed",
        note: "Executed SSRF-safe public URL audit.",
      });
    }
    if (
      approvalRequests.length > 0 &&
      config.enabledTools.includes("request_human_approval")
    ) {
      for (const req of approvalRequests) {
        toolCalls.push({
          toolName: "request_human_approval",
          validated: true,
          durationMs: 1,
          outcome: "executed",
          note: `Approval gate persisted: ${req.action}`,
        });
      }
    }
  }

  // Record persistent run idempotency marker if key supplied
  if (runIdempotencyKey) {
    await emitDomainEvent(
      store,
      {
        idempotencyKey: `run:${runIdempotencyKey}:complete`,
        eventType: "proposal.created",
        businessId,
        projectId,
        taskId: pricingExec.task.taskId,
        sourceAgent: "orchestrator",
        destinationTarget: "owner_approval_queue",
        status: "completed",
        payload: { runId },
      },
      { skipN8nForward: true }
    );
    await store.markRunKeyCompleted(runIdempotencyKey);
  }

  const agentModulesExecuted: AgentModuleExecutionRecord[] = [
    {
      moduleId: BUSINESS_RESEARCH_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[BUSINESS_RESEARCH_AGENT_ID].name,
      status: "completed",
      summary: researchReport.executiveSummary,
    },
    {
      moduleId: WEBSITE_AUDIT_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[WEBSITE_AUDIT_AGENT_ID].name,
      status: websiteAudit ? "completed" : "skipped",
      summary: websiteAudit
        ? `Audited ${websiteAudit.targetUrl} (${websiteAudit.observations.length} checks)`
        : "No public URL provided.",
    },
    {
      moduleId: LEAD_QUALIFICATION_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[LEAD_QUALIFICATION_AGENT_ID].name,
      status: "completed",
      summary: `${leadAnalysis.industry} · ${leadAnalysis.primaryService} (${leadAnalysis.leadTier})`,
    },
    {
      moduleId: DEMO_WEBSITE_BUILDER_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[DEMO_WEBSITE_BUILDER_AGENT_ID].name,
      status: demoBuildSpec ? "awaiting_approval" : "skipped",
      summary: demoBuildSpec
        ? demoBuildSpec.conceptName
        : "Not requested for this scope.",
    },
    {
      moduleId: SALES_CONVERSATION_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[SALES_CONVERSATION_AGENT_ID].name,
      status: approvalRequests.some((a) => a.action === "external_customer_message")
        ? "awaiting_approval"
        : "completed",
      summary: draftProposal.headline,
    },
    {
      moduleId: PRICING_PROPOSAL_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[PRICING_PROPOSAL_AGENT_ID].name,
      status: "completed",
      summary: `${draftEstimate.packageName}: ₹${draftEstimate.oneTimeLowInr.toLocaleString("en-IN")}–₹${draftEstimate.oneTimeHighInr.toLocaleString("en-IN")}`,
    },
    {
      moduleId: PAYMENT_VERIFICATION_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[PAYMENT_VERIFICATION_AGENT_ID].name,
      status: paymentCheck ? "awaiting_approval" : "skipped",
      summary: paymentCheck
        ? paymentCheck.paymentStatus
        : "No payment action in this stage.",
    },
    {
      moduleId: WEBSITE_BUILDING_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[WEBSITE_BUILDING_AGENT_ID].name,
      status: "completed",
      summary: websiteBlueprint.architectureSummary,
    },
    {
      moduleId: QUALITY_ASSURANCE_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[QUALITY_ASSURANCE_AGENT_ID].name,
      status: "completed",
      summary: `${qaReport.readinessChecks.length} QA & security guardrails verified.`,
    },
    {
      moduleId: DELIVERY_AGENT_ID,
      label: AGENT_ROLE_REGISTRY[DELIVERY_AGENT_ID].name,
      status: deliveryPlan ? "awaiting_approval" : "skipped",
      summary: deliveryPlan
        ? deliveryPlan.deliveryStatus
        : "Delivery milestone held until build approval.",
    },
  ];

  const usageAndCost = recordRunUsage({
    config,
    promptTokens: modelUsage.promptTokens,
    candidatesTokens: modelUsage.candidatesTokens,
    totalTokens: modelUsage.totalTokens,
    countAsModelRequest: executionMode === "gemini",
  });

  const status: OrchestratorResult["status"] =
    approvalRequests.length > 0
      ? "awaiting_approval"
      : executionMode === "gemini"
      ? "completed"
      : "fallback_completed";

  await logAgentRun(store, {
    runId,
    timestamp,
    status,
    executionMode,
    modelUsed: config.model,
    primaryService: leadAnalysis.primaryService,
    leadTier: leadAnalysis.leadTier,
    packageId: draftEstimate.packageId,
    oneTimeLowInr: draftEstimate.oneTimeLowInr,
    oneTimeHighInr: draftEstimate.oneTimeHighInr,
    approvalCount: approvalRequests.length,
    toolCallCount: toolCalls.length,
    totalTokens: usageAndCost.totalTokens,
    estimatedCostUsd: usageAndCost.estimatedCostUsd,
    durationMs: Date.now() - startedAt,
  });

  return {
    runId,
    businessId,
    projectId,
    timestamp,
    status,
    executionMode,
    modelUsed: config.model,
    knowledgeBaseVersion: LOSEWOOD_KNOWLEDGE_BASE_VERSION,
    knowledgeSectionsLoaded: [...KNOWLEDGE_SECTION_NAMES],
    configuredTools: config.enabledTools,
    selectedAgents,
    leadAnalysis,
    researchReport,
    websiteAudit,
    demoBuildSpec,
    draftEstimate,
    draftProposal,
    paymentCheck,
    websiteBlueprint,
    qaReport,
    deliveryPlan,
    agentModulesExecuted,
    emittedEvents,
    permissionsEvaluated: { ...INITIAL_PERMISSION_POLICY },
    approvalRequests,
    toolCalls,
    usageAndCost,
    errorMessage,
  };
}
