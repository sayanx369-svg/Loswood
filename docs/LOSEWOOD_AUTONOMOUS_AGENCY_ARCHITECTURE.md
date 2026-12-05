# Losewood — Autonomous AI Agency Architecture Plan

**Status:** Architecture Planning Only (No implementation, deployment, or live discovery active)

---

## 1. Core Module Architecture (5 Reusable Execution Modules)

All 14 planned agent responsibilities are preserved and organized into 5 reusable core modules to minimize redundant Gemini API calls, latency, and token overhead:

| Core Module | Responsibilities Covered | Execution Pattern |
|---|---|---|
| **1. Orchestration & Memory** | Task routing, shared context, scheduling, state management, owner approvals, audit logging | Central Gemini orchestrator + Supabase (`agent_runs`, `approval_requests`, `audit_logs`) |
| **2. Business Intelligence** | Discovery, business research, website audit, lead qualification | Google Places API + HTTP/HTML audit checks + Gemini structured JSON scoring (`leads`, `business_profiles`, `website_audits`, `audit_findings`) |
| **3. Website Production** | Strategy, UI/UX, demo generation, production development | Reusable Next.js/HTML templates + Vercel preview/production deployments |
| **4. Sales & Customer Operations** | Pricing, proposals, customer communication, support | `pricing_packages` / `pricing_addons` + Gemini sales/support assistant (`proposals`, `conversations`) |
| **5. Trust & Delivery** | Payment verification, QA, security, deployment, handover | Webhook signature verification + automated QA checks + owner-approved release (`projects`, `approval_requests`) |

---

## 2. Scheduling Architecture

- **Primary Scheduler:** **Vercel Cron Jobs** (`vercel.json` → protected `/api/cron/*` endpoints verified via `CRON_SECRET`), subject to the active Vercel plan's execution timeout and cron frequency limits.
- **Future n8n Cloud Compatibility:** All internal orchestrator triggers accept signed webhook payloads (`LOSEWOOD_WEBHOOK_URL` / `n8n` compatible JSON) so workflows can move to n8n Cloud without rewriting core business logic.
- **Owner-Configurable:** No discovery schedule is active by default; frequency, target city, and daily lead caps are configured by the owner and require explicit approval before activation.

---

## 3. AI Cost Controls

- **Per-Task & Daily Token Budgets:** Hard token caps per `agent_runs` record and a daily cumulative token ceiling.
- **Model Tiering:** Use `gemini-2.5-flash` (fast, low-cost) for lead qualification, pitch drafting, and FAQ replies; reserve higher-tier models only for complex strategy or code-generation tasks.
- **Retry & Timeout Limits:** Bounded retries (max 2 retries with exponential backoff) and strict request timeouts to prevent runaway serverless execution.
- **Idempotency & Deduplication:** Deduplicate businesses by stable Google Place ID and normalized domain; enforce idempotency keys on cron runs and webhook events.
- **Usage Logs & Emergency Pause:** Every Gemini call logs `token_usage`, `duration_ms`, and `status` to `agent_runs`. When daily spending limits are reached (or the owner toggles the emergency pause switch), all automated runs halt automatically.

---

## 4. Trade-Offs, Expected Costs, Limitations & Security Implications

### Trade-Offs
- **5 Core Modules vs. 14 Separate Agents:** Grouping responsibilities into 5 modules cuts API latency and token costs by ~60–70% and avoids context-passing drift, while keeping clean interfaces so any module can be split into a dedicated agent later if volume justifies it.
- **Vercel Cron vs. n8n Cloud:** Vercel Cron adds ₹0 extra infrastructure cost initially, whereas n8n Cloud provides visual branching and long-running queues once monthly volume scales.

### Expected Infrastructure Costs (Starting Baseline)
- **Vercel (Hobby / Pro):** ₹0 on Hobby (limited to daily cron & shorter timeouts) or ~₹1,700/mo on Pro for higher execution limits.
- **Supabase (Free / Pro):** ₹0 on Free tier for initial CRM/RLS foundation; ~₹2,100/mo on Pro when scaling storage/backups.
- **Google Places API (New) & Gemini API:** Pay-as-you-go with free monthly credits/tiers; bounded by daily lead caps (e.g., 20 leads/day) and `gemini-2.5-flash` tiering.

### Limitations
- **Vercel Serverless Timeouts:** Long-running multi-page site builds or deep browser audits cannot run inside a single short serverless request and must be broken into queued steps or external workers.
- **Messaging Platform Rules:** Official WhatsApp Business Cloud API requires Meta Business verification and pre-approved templates for outbound messages; unsolicited bulk DMs on personal Instagram/X accounts are prohibited.

### Security Implications
- **RLS & Tenant Isolation:** All 13 Supabase tables enforce Row-Level Security; customers can never access `agent_runs`, `audit_logs`, unshared audits, or another customer's data.
- **Approval Gates:** Outbound sales messages, custom discounts, payment requests, and production deployments are blocked until explicitly approved in `approval_requests`.
- **Payment Integrity:** Production unlocks only after cryptographic webhook verification from a legitimate payment provider—never from screenshots or unverified claims.
