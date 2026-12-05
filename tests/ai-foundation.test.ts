import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { verifyAdminRequest } from "../src/lib/ai/admin-auth";
import { AGENT_ROLE_REGISTRY } from "../src/lib/ai/agents/registry";
import { getAiRuntimeConfig } from "../src/lib/ai/config";
import {
  emitDomainEvent,
  executeAgentTaskWithDedupeAndRetry,
} from "../src/lib/ai/events/bus";
import {
  isWithinReplayWindow,
  signWebhookPayload,
  verifyWebhookSignature,
} from "../src/lib/ai/events/contracts";
import {
  runWithTimeoutAndRetry,
  type GeminiModelAdapter,
} from "../src/lib/ai/gemini-client";
import {
  KNOWLEDGE_SECTION_NAMES,
  LOSEWOOD_KNOWLEDGE_BASE_VERSION,
  buildKnowledgeSystemContext,
} from "../src/lib/ai/knowledge";
import { redactSensitiveText } from "../src/lib/ai/logger";
import { runLosewoodOrchestrator } from "../src/lib/ai/orchestrator";
import {
  INITIAL_PERMISSION_POLICY,
  MAX_AUTONOMOUS_DISCOUNT_PERCENT,
} from "../src/lib/ai/permissions";
import {
  InMemoryTestAiStore,
  PersistenceError,
  StorageUnavailableError,
  SupabaseAiStore,
  isValidUuid,
  resolveAiStore,
} from "../src/lib/ai/storage";
import {
  validateAndAuditWebsite,
  validateAndCalculateEstimate,
  validateClassifyLeadArgs,
  validateHumanApprovalArgs,
  validateResearchReportArgs,
  validateRouteToAgentsArgs,
  validateSafePublicUrl,
  validateWorkflowEventArgs,
} from "../src/lib/ai/tools";
import { CANONICAL_APPROVAL_ACTION_TYPES } from "../src/lib/ai/types";
import {
  recordRunUsage,
  resetDailyUsageForTest,
} from "../src/lib/ai/usage-tracker";
import {
  checkConfigurableRateLimit,
  resetRateLimitsForTest,
} from "../src/lib/rate-limit";

afterEach(() => {
  resetDailyUsageForTest();
  resetRateLimitsForTest();
  delete process.env.AI_DAILY_REQUEST_LIMIT;
  delete process.env.LOSEWOOD_ADMIN_SECRET;
  delete process.env.LOSEWOOD_ALLOW_LOCAL_DEV_ADMIN;
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  delete process.env.SUPABASE_SECRET_KEY;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  delete process.env.N8N_WEBHOOK_URL;
});

describe("Losewood Gemini AI Brain — Hardened Foundation Suite", () => {
  it("1. Orchestrates canonical UUID businesses/projects/tasks/events without invented IDs", async () => {
    const store = new InMemoryTestAiStore();
    assert.equal(Object.keys(AGENT_ROLE_REGISTRY).length, 10);
    assert.equal(KNOWLEDGE_SECTION_NAMES.length, 10);

    const result = await runLosewoodOrchestrator(
      {
        companyName: "Malabar Hearth Roastery",
        industryHint: "Hospitality & Food",
        targetWebsiteUrl: "https://example.com",
        requestedDemoBuild: true,
        requestText:
          "We are a specialty cafe in Kochi needing a demo website concept, audit of our current page, and modern online menu.",
        dryRunWithoutModel: true,
      },
      { storeOverride: store }
    );

    assert.equal(result.knowledgeBaseVersion, LOSEWOOD_KNOWLEDGE_BASE_VERSION);
    assert.ok(isValidUuid(result.businessId));
    assert.ok(isValidUuid(result.projectId));
    assert.equal(store.businesses.has(result.businessId), true);
    assert.equal(store.projects.has(result.projectId!), true);
    assert.ok(result.emittedEvents.length >= 6);
    for (const ev of result.emittedEvents) {
      assert.ok(isValidUuid(ev.eventId));
      assert.equal(ev.businessId, result.businessId);
      assert.equal(ev.projectId, result.projectId);
    }
  });

  it("2. Grounds Gemini in Knowledge Base, routes tools & specialist agents, and tracks cost", async () => {
    const store = new InMemoryTestAiStore();
    let capturedSystemPrompt = "";
    let turn = 0;

    const mockAdapter: GeminiModelAdapter = {
      async generateContent(params) {
        capturedSystemPrompt = String(params.config.systemInstruction ?? "");
        turn += 1;
        if (turn === 1) {
          return {
            functionCalls: [
              {
                name: "route_to_specialist_agent",
                args: {
                  targetAgents: [
                    "business-research",
                    "lead-qualification",
                    "sales-conversation",
                    "pricing-proposal",
                    "final-website-builder",
                    "qa-security",
                  ],
                  routingRationale: "New D2C storefront with AI lead qualification",
                },
              },
              {
                name: "classify_lead_and_services",
                args: {
                  industry: "Retail & D2C",
                  businessType: "Artisanal Spice Storefront",
                  leadTier: "flagship",
                  urgency: "near_term",
                  complexity: "high",
                  clarityScore: 91,
                  primaryService: "ecommerce-websites",
                  secondaryServices: ["ai-integrations", "business-automation"],
                  summary: "Custom e-commerce storefront with AI enquiry triage",
                  rationale: "Catalog browsing + automation workflows fit E-commerce package.",
                },
              },
              {
                name: "calculate_losewood_estimate",
                args: {
                  packageId: "ecommerce-website",
                  requestedPages: 12,
                  featureIds: ["whatsapp", "cms-blog"],
                  addOnIds: ["ai-chatbot", "business-automation"],
                  maintenanceId: "growth",
                  requestedDiscountPercent: 0,
                },
              },
            ],
            usageMetadata: {
              promptTokenCount: 510,
              candidatesTokenCount: 190,
              totalTokenCount: 700,
            },
          };
        }

        return {
          text: "Routed agents, selected E-commerce + AI stack, calculated INR draft.",
          usageMetadata: {
            promptTokenCount: 740,
            candidatesTokenCount: 90,
            totalTokenCount: 830,
          },
        };
      },
    };

    const result = await runLosewoodOrchestrator(
      {
        companyName: "Nilgiri Spice Pantry",
        requestText:
          "Build an e-commerce store for 25 spice SKUs with CRM order automation and AI wholesale enquiry sorting.",
      },
      { adapterOverride: mockAdapter, storeOverride: store }
    );

    assert.equal(result.executionMode, "gemini");
    assert.equal(result.status, "completed");
    assert.ok(capturedSystemPrompt.includes("LOSEWOOD KNOWLEDGE BASE"));
    assert.equal(result.draftEstimate.oneTimeLowInr, 102999);
    assert.equal(result.usageAndCost.totalTokens, 1530);
    assert.equal(store.runLogs.length, 1);
  });

  it("3. Rejects missing parent FKs cleanly and isolates delivery retries from immutable events", async () => {
    const store = new InMemoryTestAiStore();

    // Missing parent FK check
    await assert.rejects(
      async () =>
        store.insertDomainEvent({
          idempotencyKey: "bad-fk-event",
          eventType: "business.discovered",
          businessId: "00000000-0000-4000-8000-000000000000",
          sourceAgent: "orchestrator",
          destinationTarget: "website-audit",
          payload: {},
        }),
      PersistenceError
    );

    // Non-UUID invented string check
    await assert.rejects(
      async () =>
        store.insertDomainEvent({
          idempotencyKey: "bad-uuid-event",
          eventType: "business.discovered",
          businessId: "biz-invented-123",
          sourceAgent: "orchestrator",
          destinationTarget: "website-audit",
          payload: {},
        }),
      PersistenceError
    );

    // Append-only event + separate delivery attempt retries
    const { businessId } = await store.ensureBusiness({
      name: "Jaipur Looms",
      industry: "Textiles",
    });
    process.env.N8N_WEBHOOK_URL = "https://n8n.example.invalid/webhook/test";

    let attempts = 0;
    const emitted = await emitDomainEvent(
      store,
      {
        idempotencyKey: "ev-delivery-retry-1",
        eventType: "business.discovered",
        businessId,
        sourceAgent: "orchestrator",
        destinationTarget: "n8n_cloud",
        payload: { city: "Jaipur" },
      },
      {
        maxDeliveryAttempts: 2,
        transportOverride: async () => {
          attempts += 1;
          if (attempts === 1) {
            return { delivered: false, httpStatus: 503, errorMessage: "n8n busy" };
          }
          return { delivered: true, httpStatus: 200 };
        },
      }
    );

    assert.equal(emitted.duplicate, false);
    assert.equal(attempts, 2);
    assert.equal(emitted.deliveries.length, 2);
    assert.equal(emitted.deliveries[0].status, "retrying");
    assert.equal(emitted.deliveries[1].status, "delivered");
    assert.equal(emitted.event.n8nForwardStatus, "delivered");
    // Stored domain event remained immutable/frozen while deliveries tracked separately
    const storedEvent = store.events.get(emitted.event.eventId);
    assert.equal(Object.isFrozen(storedEvent), true);
    assert.equal(storedEvent?.n8nForwardStatus, "not_sent");
  });

  it("4. Prevents duplicate tasks & orchestrator runs and recovers failed tasks via retries", async () => {
    const store = new InMemoryTestAiStore();
    const { businessId } = await store.ensureBusiness({
      name: "Pune Craft",
      industry: "Retail",
    });

    let tries = 0;
    const first = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: "task-retry-dedupe-1",
      businessId,
      agentRole: "website-audit",
      maxAttempts: 3,
      handler: async () => {
        tries += 1;
        if (tries < 3) throw new Error("Transient timeout");
        return { ok: true };
      },
    });
    assert.equal(first.duplicate, false);
    assert.equal(first.task.status, "completed");
    assert.equal(first.task.attemptCount, 3);

    const dup = await executeAgentTaskWithDedupeAndRetry(store, {
      idempotencyKey: "task-retry-dedupe-1",
      businessId,
      agentRole: "website-audit",
      handler: async () => ({ ok: false }),
    });
    assert.equal(dup.duplicate, true);
    assert.equal(dup.task.taskId, first.task.taskId);

    // Orchestrator run dedupe
    const r1 = await runLosewoodOrchestrator(
      {
        idempotencyKey: "orch-dedupe-shared",
        companyName: "Jaipur Looms",
        requestText: "Website development needed for handloom textile studio in Jaipur.",
        dryRunWithoutModel: true,
      },
      { storeOverride: store }
    );
    const r2 = await runLosewoodOrchestrator(
      {
        idempotencyKey: "orch-dedupe-shared",
        companyName: "Jaipur Looms",
        requestText: "Website development needed for handloom textile studio in Jaipur.",
        dryRunWithoutModel: true,
      },
      { storeOverride: store }
    );
    assert.equal(r1.status, "fallback_completed");
    assert.equal(r2.status, "duplicate_ignored");
  });

  it("5. Validates every canonical approval action type and rejects invalid/malformed inputs", async () => {
    const store = new InMemoryTestAiStore();
    const { businessId } = await store.ensureBusiness({
      name: "Approval Parity Co",
      industry: "Services",
    });

    for (const actionType of CANONICAL_APPROVAL_ACTION_TYPES) {
      const toolCheck = validateHumanApprovalArgs({
        action: actionType,
        summary: `Verify ${actionType}`,
        targetAudience: "Losewood owner",
        blockingReason: "Requires sign-off",
      });
      assert.equal(toolCheck.ok, true);
      await store.createApprovalRecord({
        businessId,
        actionType,
        summary: `Verify ${actionType}`,
        blockingReason: "Requires sign-off",
      });
    }
    assert.equal(store.approvals.length, CANONICAL_APPROVAL_ACTION_TYPES.length);

    // Unknown action types rejected cleanly
    assert.equal(
      validateHumanApprovalArgs({
        action: "outbound_sales_message", // old legacy mismatched string must fail
        summary: "bad",
        targetAudience: "bad",
        blockingReason: "bad",
      }).ok,
      false
    );
    await assert.rejects(
      async () =>
        store.createApprovalRecord({
          businessId,
          actionType: "unknown_action" as never,
          summary: "bad",
          blockingReason: "bad",
        }),
      PersistenceError
    );

    assert.equal(validateRouteToAgentsArgs({ targetAgents: ["rogue"], routingRationale: "x" }).ok, false);
    assert.equal(validateAndCalculateEstimate({ packageId: "free", requestedPages: 5 }).ok, false);
    assert.equal(validateClassifyLeadArgs({ industry: "Food" }).ok, false);
    assert.equal(validateResearchReportArgs({ executiveSummary: "Only" }).ok, false);
    assert.equal(
      validateWorkflowEventArgs({
        eventType: "database.wiped",
        destinationTarget: "n8n_cloud",
        summary: "bad",
      }).ok,
      false
    );
    assert.equal(validateSafePublicUrl("http://127.0.0.1:3099"), null);
    assert.ok(validateSafePublicUrl("https://losewood.store"));
    assert.equal((await validateAndAuditWebsite({ targetUrl: "http://10.0.0.1" })).ok, false);
  });

  it("6. Fails closed on missing privileged Supabase key and surfaces Supabase write errors cleanly", async () => {
    // Only publishable key set, SUPABASE_SECRET_KEY missing -> MUST fail closed (never fall back!)
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_dummy";

    assert.throws(() => resolveAiStore({ allowTestStore: false }), (err) => {
      assert.ok(err instanceof StorageUnavailableError);
      assert.deepEqual(err.missingVars, ["SUPABASE_SECRET_KEY"]);
      return true;
    });

    // Mocked SupabaseClient returning { error } MUST throw PersistenceError (never swallow errors!)
    const errorSupabaseMock = {
      from() {
        return {
          insert() {
            return {
              select() {
                return {
                  single: async () => ({
                    data: null,
                    error: { message: "violates row-level security policy", code: "42501" },
                  }),
                };
              },
            };
          },
        };
      },
    };
    const supabaseStore = new SupabaseAiStore(errorSupabaseMock as never);
    await assert.rejects(
      async () =>
        supabaseStore.ensureBusiness({
          name: "Fail Check",
          industry: "Retail",
        }),
      PersistenceError
    );
  });

  it("7. Enforces permission gates, support rules, Gemini API failure fallback & retry backoff", async () => {
    const store = new InMemoryTestAiStore();
    assert.equal(INITIAL_PERMISSION_POLICY.incoming_support_reply, "autonomous_within_rules");
    assert.equal(MAX_AUTONOMOUS_DISCOUNT_PERCENT, 0);

    const failingAdapter: GeminiModelAdapter = {
      async generateContent() {
        throw new Error("Gemini upstream 401 rejected key AIzaSySecretValueMustBeRedacted999");
      },
    };

    const gated = await runLosewoodOrchestrator(
      {
        companyName: "Monsoon Skin Clinic",
        requestedDiscountPercent: 15,
        requestText:
          "Please send outreach to the lead, issue a final quotation with 15% discount, commit to deliver in 5 days, verify payment UTR, publish website live, and delete database staging tables.",
      },
      { adapterOverride: failingAdapter, storeOverride: store }
    );

    assert.equal(gated.executionMode, "deterministic_fallback");
    assert.equal(gated.status, "awaiting_approval");
    assert.equal(gated.errorMessage?.includes("AIzaSySecret"), false);
    assert.equal(store.approvals.length, gated.approvalRequests.length);
    assert.ok(gated.approvalRequests.some((r) => r.action === "discount_outside_limit"));

    let modelAttempts = 0;
    const recovered = await runWithTimeoutAndRetry(
      async () => {
        modelAttempts += 1;
        if (modelAttempts < 2) throw new Error("HTTP 503 Service Unavailable");
        return "ok";
      },
      { timeoutMs: 2000, maxRetries: 2 }
    );
    assert.equal(recovered, "ok");
    assert.equal(modelAttempts, 2);
  });

  it("8. Enforces security checks: strict admin-auth (no host spoofing), rate limiting, replay window, and PII redaction", async () => {
    const kbText = buildKnowledgeSystemContext();
    assert.ok(kbText.includes("losewood.store"));

    const redacted = redactSensitiveText(
      "Founder priya@client.in (+91 98111 22334) key sk-liveSecretToken12345 sb_secret_abc1234567"
    );
    assert.equal(redacted.includes("priya@client.in"), false);
    assert.equal(redacted.includes("98111"), false);
    assert.equal(redacted.includes("sk-liveSecretToken"), false);
    assert.equal(redacted.includes("sb_secret_"), false);

    // Host spoofing MUST NOT authorize unconfigured admin secret
    const spoofedLocalhostReq = new Request("https://losewood.store/api/admin/ai-test", {
      headers: { host: "localhost:3000" },
    });
    assert.equal(verifyAdminRequest(spoofedLocalhostReq).authorized, false);

    process.env.LOSEWOOD_ADMIN_SECRET = "verified-secret";
    assert.equal(
      verifyAdminRequest(
        new Request("https://losewood.store/api/admin/ai-test", {
          headers: { "x-losewood-admin-secret": "verified-secret" },
        })
      ).authorized,
      true
    );

    // Rate limiting check
    for (let i = 0; i < 3; i += 1) {
      assert.equal(checkConfigurableRateLimit("test-ip", 3, 60_000).allowed, true);
    }
    const blockedRate = checkConfigurableRateLimit("test-ip", 3, 60_000);
    assert.equal(blockedRate.allowed, false);
    assert.ok(blockedRate.retryAfterSeconds >= 1);

    // Webhook replay window & signature checks
    assert.equal(isWithinReplayWindow(new Date().toISOString()), true);
    assert.equal(isWithinReplayWindow(new Date(Date.now() - 10 * 60_000).toISOString()), false);
    assert.equal(isWithinReplayWindow("invalid-timestamp"), false);

    const payload = JSON.stringify({ eventType: "customer.replied" });
    const sig = signWebhookPayload(payload, "n8n-secret");
    assert.equal(verifyWebhookSignature(payload, sig, "n8n-secret"), true);
    assert.equal(verifyWebhookSignature(payload, "bad", "n8n-secret"), false);

    // Budget cap enforcement
    const store = new InMemoryTestAiStore();
    process.env.AI_DAILY_REQUEST_LIMIT = "1";
    const cfg = getAiRuntimeConfig();
    recordRunUsage({
      config: cfg,
      promptTokens: 100,
      candidatesTokens: 50,
      countAsModelRequest: true,
    });
    const capped = await runLosewoodOrchestrator(
      { requestText: "Need a simple website for an accounting consultancy." },
      {
        storeOverride: store,
        adapterOverride: {
          async generateContent() {
            throw new Error("Should not call Gemini when budget exhausted");
          },
        },
      }
    );
    assert.equal(capped.status, "usage_limit_reached");
  });
});
