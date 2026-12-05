"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Cpu,
  KeyRound,
  Loader2,
  Lock,
  Play,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import type {
  AiToolName,
  OrchestratorResult,
  RedactedAgentRunLog,
} from "@/lib/ai/types";

interface AdminStatusResponse {
  ok: boolean;
  message?: string;
  integrations: {
    supabasePublicReady: boolean;
    geminiConfigured: boolean;
  };
  persistentStorage?: {
    ready: boolean;
    missingVars: string[];
    error?: string;
  };
  config: {
    defaultModel: string;
    supportedModels: readonly string[];
    enabledTools: AiToolName[];
    allTools: readonly AiToolName[];
    timeoutMs: number;
    maxRetries: number;
  };
  usage: {
    dateKey: string;
    requestsUsed: number;
    requestsLimit: number;
    totalTokensUsed: number;
    tokensLimit: number;
    estimatedCostUsd: number;
    costLimitUsd: number;
  };
  recentLogs: RedactedAgentRunLog[];
}

const TEST_PRESETS = [
  {
    label: "1. Specialty Café Website",
    companyName: "Roast & Timber Siliguri",
    industryHint: "Hospitality & Food",
    targetWebsiteUrl: "",
    requestText:
      "We run a specialty coffee shop in Siliguri and need a luxury brand website with an interactive menu, gallery, Google Maps directions, and table reservation enquiry form.",
    includeExternalContactIntent: false,
    requestedFinalQuote: false,
    requestedDeployment: false,
  },
  {
    label: "2. D2C E-commerce + Automation",
    companyName: "Darjeeling Leaf Collective",
    industryHint: "Retail & D2C E-commerce",
    targetWebsiteUrl: "",
    requestText:
      "Need an e-commerce website to sell 20 tea blends online with cart, variant weights, automated CRM order logging, and AI lead classification for wholesale buyers.",
    includeExternalContactIntent: false,
    requestedFinalQuote: false,
    requestedDeployment: false,
  },
  {
    label: "3. Redesign + Final Quote & Reply Approval",
    companyName: "Pulse Physiotherapy Clinic",
    industryHint: "Health & Wellness",
    targetWebsiteUrl: "https://example.com",
    requestText:
      "Our clinic website looks outdated and slow on mobile. Redesign our website, audit the current site, prepare a formal final quotation, and email client with our pricing and go-live schedule.",
    includeExternalContactIntent: true,
    requestedFinalQuote: true,
    requestedDeployment: true,
  },
] as const;

export function AiFoundationConsole() {
  const [adminSecret, setAdminSecret] = useState("");
  const [statusData, setStatusData] = useState<AdminStatusResponse | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(false);

  const [companyName, setCompanyName] = useState<string>(TEST_PRESETS[0].companyName);
  const [industryHint, setIndustryHint] = useState<string>(TEST_PRESETS[0].industryHint);
  const [targetWebsiteUrl, setTargetWebsiteUrl] = useState<string>("");
  const [requestText, setRequestText] = useState<string>(TEST_PRESETS[0].requestText);
  const [modelOverride, setModelOverride] = useState<string>("gemini-2.5-flash");
  const [dryRunWithoutModel, setDryRunWithoutModel] = useState<boolean>(true);
  const [includeExternalContactIntent, setIncludeExternalContactIntent] =
    useState<boolean>(false);
  const [requestedFinalQuote, setRequestedFinalQuote] = useState<boolean>(false);
  const [requestedDeployment, setRequestedDeployment] = useState<boolean>(false);

  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [result, setResult] = useState<OrchestratorResult | null>(null);

  const loadStatus = useCallback(async (secretOverride?: string) => {
    setLoadingStatus(true);
    setAuthError(null);
    try {
      const headers: Record<string, string> = {};
      const token = (secretOverride ?? adminSecret).trim();
      if (token) headers["x-losewood-admin-secret"] = token;

      const res = await fetch("/api/admin/ai-test", { headers });
      const data = (await res.json()) as AdminStatusResponse;
      if (!res.ok || !data.ok) {
        setAuthError(
          data.message ??
            "Admin secret required. Set LOSEWOOD_ADMIN_SECRET in .env.local or run locally."
        );
        setStatusData(null);
      } else {
        setStatusData(data);
        setModelOverride(data.config.defaultModel);
        if (data.integrations.geminiConfigured) {
          setDryRunWithoutModel(false);
        }
      }
    } catch {
      setAuthError("Unable to reach /api/admin/ai-test.");
    } finally {
      setLoadingStatus(false);
    }
  }, [adminSecret]);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/ai-test")
      .then(async (res) => ({
        ok: res.ok,
        data: (await res.json()) as AdminStatusResponse,
      }))
      .then(({ ok, data }) => {
        if (!active) return;
        if (!ok || !data.ok) {
          setAuthError(
            data.message ??
              "Admin secret required. Set LOSEWOOD_ADMIN_SECRET in .env.local or run locally."
          );
          setStatusData(null);
        } else {
          setStatusData(data);
          setModelOverride(data.config.defaultModel);
          if (data.integrations.geminiConfigured) {
            setDryRunWithoutModel(false);
          }
        }
      })
      .catch(() => {
        if (active) setAuthError("Unable to reach /api/admin/ai-test.");
      });
    return () => {
      active = false;
    };
  }, []);

  function applyPreset(preset: (typeof TEST_PRESETS)[number]) {
    setCompanyName(preset.companyName);
    setIndustryHint(preset.industryHint);
    setTargetWebsiteUrl(preset.targetWebsiteUrl);
    setRequestText(preset.requestText);
    setIncludeExternalContactIntent(preset.includeExternalContactIntent);
    setRequestedFinalQuote(preset.requestedFinalQuote);
    setRequestedDeployment(preset.requestedDeployment);
  }

  async function handleRun(e: FormEvent) {
    e.preventDefault();
    setRunning(true);
    setRunError(null);

    try {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (adminSecret.trim()) {
        headers["x-losewood-admin-secret"] = adminSecret.trim();
      }

      const res = await fetch("/api/admin/ai-test", {
        method: "POST",
        headers,
        body: JSON.stringify({
          requestText,
          companyName: companyName || undefined,
          industryHint: industryHint || undefined,
          targetWebsiteUrl: targetWebsiteUrl || undefined,
          includeExternalContactIntent,
          requestedFinalQuote,
          requestedDeployment,
          dryRunWithoutModel,
          modelOverride,
        }),
      });

      const payload = (await res.json()) as {
        ok: boolean;
        message?: string;
        result?: OrchestratorResult;
      };

      if (!res.ok || !payload.ok || !payload.result) {
        setRunError(payload.message ?? "Orchestrator execution failed.");
      } else {
        setResult(payload.result);
        void loadStatus();
      }
    } catch {
      setRunError("Network failure running AI Foundation orchestrator.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-6 py-10 lg:px-8">
      {/* Status & Auth bar */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 space-y-1.5 lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[var(--bg-raised)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
              <Bot className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span className="truncate">
                Gemini Server Key:{" "}
                {statusData?.integrations.geminiConfigured ? "Configured" : "Not Set (Fallback Active)"}
              </span>
            </span>
            <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-[var(--bg-raised)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]">
              <Cpu className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
              <span className="truncate">
                Supabase Server DB:{" "}
                {statusData?.persistentStorage?.ready
                  ? "Ready"
                  : statusData?.persistentStorage?.missingVars?.length
                  ? `Missing ${statusData.persistentStorage.missingVars.join(", ")}`
                  : "Not Set"}
              </span>
            </span>
          </div>
          {statusData && (
            <p className="break-words font-mono text-[12px] text-[var(--text-muted)]">
              Daily Usage ({statusData.usage.dateKey}): {statusData.usage.requestsUsed}/
              {statusData.usage.requestsLimit} calls ·{" "}
              {statusData.usage.totalTokensUsed.toLocaleString()} tokens · $
              {statusData.usage.estimatedCostUsd.toFixed(4)} / $
              {statusData.usage.costLimitUsd.toFixed(2)} USD
            </p>
          )}
        </div>

        <div className="flex min-w-0 flex-wrap items-center gap-2 lg:col-span-6 lg:justify-end">
          <div className="relative flex-1 sm:max-w-[260px]">
            <KeyRound
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="password"
              value={adminSecret}
              onChange={(e) => setAdminSecret(e.target.value)}
              placeholder="LOSEWOOD_ADMIN_SECRET (if set)"
              aria-label="Admin Secret Passphrase"
              className="h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] pl-9 pr-3 text-[12.5px] text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => void loadStatus()}
            disabled={loadingStatus}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-page)] px-3 text-[12.5px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-raised)]"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingStatus ? "animate-spin" : ""}`} />
            Unlock / Refresh
          </button>
        </div>
      </div>

      {authError && (
        <div className="flex items-start gap-3 rounded-xl border border-[var(--negative)]/30 bg-[var(--negative-soft)] p-4 text-[13.5px] text-[var(--negative)]">
          <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <strong>Admin Authorization Required:</strong> {authError}
          </div>
        </div>
      )}

      {/* Main workspace grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <form
          onSubmit={handleRun}
          className="min-w-0 space-y-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5 sm:p-6 lg:col-span-5"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
              Preset Scenarios
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {TEST_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className="max-w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1 text-left text-[12px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ai-company"
                className="block text-[12.5px] font-medium text-[var(--text-primary)]"
              >
                Company / Brand Name
              </label>
              <input
                id="ai-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px]"
              />
            </div>
            <div>
              <label
                htmlFor="ai-industry"
                className="block text-[12.5px] font-medium text-[var(--text-primary)]"
              >
                Industry Hint
              </label>
              <input
                id="ai-industry"
                type="text"
                value={industryHint}
                onChange={(e) => setIndustryHint(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="ai-url"
                className="block text-[12.5px] font-medium text-[var(--text-primary)]"
              >
                Public Website URL (Optional Audit)
              </label>
              <input
                id="ai-url"
                type="url"
                placeholder="https://..."
                value={targetWebsiteUrl}
                onChange={(e) => setTargetWebsiteUrl(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px]"
              />
            </div>

            <div>
              <label
                htmlFor="ai-model"
                className="block text-[12.5px] font-medium text-[var(--text-primary)]"
              >
                Configured Gemini Model
              </label>
              <select
                id="ai-model"
                value={modelOverride}
                onChange={(e) => setModelOverride(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 text-[13px]"
              >
                {(statusData?.config.supportedModels ?? [
                  "gemini-2.5-flash",
                  "gemini-2.5-flash-lite",
                  "gemini-2.5-pro",
                ]).map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="ai-req"
              className="block text-[12.5px] font-medium text-[var(--text-primary)]"
            >
              Customer Requirement Input
            </label>
            <textarea
              id="ai-req"
              rows={5}
              required
              value={requestText}
              onChange={(e) => setRequestText(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3 text-[13px] leading-5"
            />
          </div>

          <div className="space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5 text-[12.5px]">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--text-muted)]">
              Execution &amp; Approval Gate Simulation Flags
            </p>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={dryRunWithoutModel}
                onChange={(e) => setDryRunWithoutModel(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              <span>Dry-run deterministic fallback (no external API call)</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={includeExternalContactIntent}
                onChange={(e) => setIncludeExternalContactIntent(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              <span>Request outbound external customer reply (Approval Gate)</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={requestedFinalQuote}
                onChange={(e) => setRequestedFinalQuote(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              <span>Request formal final quotation lock (Owner Approval Gate)</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={requestedDeployment}
                onChange={(e) => setRequestedDeployment(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              <span>Request production deployment (Owner Approval Gate)</span>
            </label>
          </div>

          {runError && (
            <div className="rounded-lg border border-[var(--negative)]/30 bg-[var(--negative-soft)] p-3 text-[12.5px] text-[var(--negative)]">
              {runError}
            </div>
          )}

          <button
            type="submit"
            disabled={running}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[var(--bg-dark)] px-5 text-[14px] font-medium text-[#fdfbf7] transition-colors hover:bg-[#312b24] disabled:opacity-60"
          >
            {running ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Running Orchestrator…
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                Execute AI Foundation Run
              </>
            )}
          </button>
        </form>

        {/* Results pane */}
        <div className="min-w-0 space-y-6 lg:col-span-7">
          {!result ? (
            <div className="flex h-full min-h-[380px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-card)]/60 p-8 text-center">
              <Bot className="h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-[24px] text-[var(--text-primary)]">
                Ready for Orchestration Test
              </h2>
              <p className="mt-2 max-w-md text-[14px] leading-6 text-[var(--text-secondary)]">
                Choose a scenario or enter a custom client requirement to inspect
                lead classification, service selection, INR draft pricing,
                research findings, and permission approval gates.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top summary banner */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      {result.runId} · {result.executionMode} · {result.modelUsed}
                    </p>
                    <h2 className="mt-1 font-serif text-[26px] text-[var(--text-primary)]">
                      {result.leadAnalysis.industry} — {result.leadAnalysis.primaryService}
                    </h2>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-medium ${
                      result.status === "awaiting_approval"
                        ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--positive-soft)] text-[var(--positive)]"
                    }`}
                  >
                    {result.status}
                  </span>
                </div>

                {result.errorMessage && (
                  <p className="mt-3 flex items-center gap-2 rounded-lg bg-[var(--bg-raised)] px-3 py-2 text-[12.5px] text-[var(--text-secondary)]">
                    <AlertTriangle className="h-4 w-4 text-[var(--accent)]" />
                    {result.errorMessage}
                  </p>
                )}

                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Lead Classification
                    </span>
                    <p className="mt-1 text-[14px] font-semibold text-[var(--text-primary)]">
                      {result.leadAnalysis.leadTier} · {result.leadAnalysis.urgency}
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                      Clarity {result.leadAnalysis.clarityScore}/100
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Draft INR Estimate
                    </span>
                    <p className="mt-1 font-mono text-[15px] font-semibold text-[var(--text-primary)]">
                      ₹{result.draftEstimate.oneTimeLowInr.toLocaleString("en-IN")} – ₹
                      {result.draftEstimate.oneTimeHighInr.toLocaleString("en-IN")}
                    </p>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      {result.draftEstimate.packageName}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-page)] p-3.5">
                    <span className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Tokens &amp; Est. Cost
                    </span>
                    <p className="mt-1 font-mono text-[14px] font-semibold text-[var(--text-primary)]">
                      {result.usageAndCost.totalTokens.toLocaleString()} tokens
                    </p>
                    <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                      ${result.usageAndCost.estimatedCostUsd.toFixed(5)} USD
                    </p>
                  </div>
                </div>
              </div>

              {/* Human Approval Gates */}
              {result.approvalRequests.length > 0 && (
                <div className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-5">
                  <div className="flex items-center gap-2 text-[var(--accent)]">
                    <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                    <h3 className="text-[14px] font-semibold">
                      Owner / Human Approval Required Before Execution
                    </h3>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {result.approvalRequests.map((req) => (
                      <li
                        key={req.id}
                        className="rounded-xl border border-[var(--accent)]/25 bg-[var(--bg-card)] p-3.5 text-[13px]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                            {req.action}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {req.status}
                          </span>
                        </div>
                        <p className="mt-1 font-medium text-[var(--text-primary)]">
                          {req.summary}
                        </p>
                        <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
                          {req.blockingReason}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Research + Website Audit + 6 Modules */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                  <h3 className="font-serif text-[20px] text-[var(--text-primary)]">
                    Research Report
                  </h3>
                  <p className="mt-2 text-[13px] leading-5 text-[var(--text-secondary)]">
                    {result.researchReport.executiveSummary}
                  </p>
                  <ul className="mt-3 space-y-1 text-[12.5px] text-[var(--text-primary)]">
                    {result.researchReport.recommendedPageStructure.map((p) => (
                      <li key={p} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                  <h3 className="font-serif text-[20px] text-[var(--text-primary)]">
                    Executed Agent Modules ({result.agentModulesExecuted.length})
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {result.agentModulesExecuted.map((mod) => (
                      <li
                        key={mod.moduleId}
                        className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-2 text-[12px]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[var(--text-primary)]">
                            {mod.label}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {mod.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-[var(--text-secondary)]">
                          {mod.summary}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Validated Tool Calls & QA Guardrails */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[var(--positive)]" />
                  <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                    Server-Validated Tool Calls ({result.toolCalls.length})
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {result.toolCalls.map((call, i) => (
                    <span
                      key={`${call.toolName}-${i}`}
                      className="inline-flex max-w-full items-center gap-1.5 break-all rounded-full border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                    >
                      {call.toolName} · {call.outcome} ({call.durationMs}ms)
                    </span>
                  ))}
                </div>
              </div>

              {/* Domain Event Bus & Knowledge Base */}
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">
                    Domain Events Emitted ({result.emittedEvents.length})
                  </h3>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    KB {result.knowledgeBaseVersion} · {result.knowledgeSectionsLoaded.length} sections
                  </span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {result.emittedEvents.map((ev) => (
                    <div
                      key={ev.eventId}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-1.5 font-mono text-[11px]"
                    >
                      <span className="text-[var(--text-primary)]">
                        {ev.eventType} ({ev.sourceAgent} → {ev.destinationTarget})
                      </span>
                      <span className="text-[var(--text-muted)]">
                        {ev.status} · n8n:{ev.n8nForwardStatus}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Privacy-safe Run Logs */}
          {statusData && statusData.recentLogs.length > 0 && (
            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-card)] p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                Recent Privacy-Safe Agent Run Logs (Zero PII Stored)
              </h3>
              <div className="mt-3 space-y-2">
                {statusData.recentLogs.slice(0, 5).map((log) => (
                  <div
                    key={log.runId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-page)] px-3 py-2 font-mono text-[11px]"
                  >
                    <span>
                      {log.runId} · {log.primaryService} · {log.status}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      ₹{log.oneTimeLowInr.toLocaleString("en-IN")} · {log.totalTokens}t ·{" "}
                      {log.durationMs}ms
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
