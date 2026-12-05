-- =============================================================================
-- Losewood Gemini AI Brain — Unified Shared State & Event Bus Schema
-- Apply via Supabase CLI or SQL Editor when ready. Do NOT execute destructive resets.
-- Follows Supabase Postgres Best Practices: RLS enabled on all public tables,
-- default-deny for anon/authenticated, explicit FK & partial retry indexes,
-- idempotency keys for deduplication, and SECURITY INVOKER trigger function.
-- =============================================================================

create extension if not exists pgcrypto;

-- Shared updated_at trigger function with locked empty search_path
create or replace function public.set_ai_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Businesses discovered or qualified by Losewood AI
create table if not exists public.ai_businesses (
  id uuid primary key default gen_random_uuid(),
  external_ref text unique,
  name text not null,
  industry text not null,
  public_website_url text,
  lifecycle_stage text not null default 'discovered'
    check (lifecycle_stage in (
      'discovered',
      'audited',
      'qualified',
      'demo_built',
      'proposal_drafted',
      'active_client',
      'archived'
    )),
  latest_audit_summary jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_ai_businesses_stage
  on public.ai_businesses (lifecycle_stage, updated_at desc);

create trigger trg_ai_businesses_updated_at
  before update on public.ai_businesses
  for each row execute function public.set_ai_updated_at();

-- 2. Scoped digital agency projects
create table if not exists public.ai_projects (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.ai_businesses(id) on delete cascade,
  title text not null,
  primary_service text not null
    check (primary_service in (
      'website-development',
      'ecommerce-websites',
      'website-redesign',
      'business-automation',
      'ai-integrations'
    )),
  package_id text not null,
  draft_low_inr integer not null check (draft_low_inr >= 0),
  draft_high_inr integer not null check (draft_high_inr >= draft_low_inr),
  approved_quote_inr integer check (approved_quote_inr is null or approved_quote_inr >= 0),
  project_status text not null default 'scoping'
    check (project_status in (
      'scoping',
      'demo_in_progress',
      'demo_review_required',
      'proposal_pending_approval',
      'payment_pending_verification',
      'production_build',
      'qa_completed',
      'delivery_pending_approval',
      'delivered',
      'on_hold'
    )),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_ai_projects_business_id
  on public.ai_projects (business_id);

create index if not exists idx_ai_projects_status
  on public.ai_projects (project_status, updated_at desc);

create trigger trg_ai_projects_updated_at
  before update on public.ai_projects
  for each row execute function public.set_ai_updated_at();

-- 3. Specialist agent execution tasks with deduplication & bounded retries
create table if not exists public.ai_agent_tasks (
  id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique,
  business_id uuid not null references public.ai_businesses(id) on delete cascade,
  project_id uuid references public.ai_projects(id) on delete set null,
  agent_role text not null,
  status text not null default 'pending'
    check (status in ('pending', 'running', 'retrying', 'completed', 'failed', 'awaiting_approval')),
  attempt_count integer not null default 0 check (attempt_count >= 0),
  max_attempts integer not null default 3 check (max_attempts >= 1),
  next_retry_at timestamptz,
  input_payload jsonb not null default '{}'::jsonb,
  output_payload jsonb,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_ai_agent_tasks_business_id
  on public.ai_agent_tasks (business_id);

create index if not exists idx_ai_agent_tasks_project_id
  on public.ai_agent_tasks (project_id)
  where project_id is not null;

create index if not exists idx_ai_agent_tasks_retry_queue
  on public.ai_agent_tasks (status, next_retry_at)
  where status in ('pending', 'retrying');

create trigger trg_ai_agent_tasks_updated_at
  before update on public.ai_agent_tasks
  for each row execute function public.set_ai_updated_at();

-- 4. Immutable domain event bus shared across agents and n8n Cloud workflows
create table if not exists public.ai_domain_events (
  event_id uuid primary key default gen_random_uuid(),
  idempotency_key text not null unique,
  event_type text not null,
  business_id uuid not null references public.ai_businesses(id) on delete cascade,
  project_id uuid references public.ai_projects(id) on delete set null,
  task_id uuid references public.ai_agent_tasks(id) on delete set null,
  source_agent text not null,
  destination_target text not null,
  status text not null default 'pending'
    check (status in ('pending', 'dispatched', 'completed', 'failed')),
  payload jsonb not null default '{}'::jsonb,
  n8n_dispatch_status text not null default 'not_sent'
    check (n8n_dispatch_status in ('not_sent', 'forwarded', 'failed', 'skipped')),
  occurred_at timestamptz not null default now()
);

create index if not exists idx_ai_domain_events_business_time
  on public.ai_domain_events (business_id, occurred_at desc);

create index if not exists idx_ai_domain_events_type_status
  on public.ai_domain_events (event_type, status, occurred_at desc);

create index if not exists idx_ai_domain_events_task_id
  on public.ai_domain_events (task_id)
  where task_id is not null;

-- 5. Owner approval gates (sales send, quotes, discounts, commitments, payments, deploy, destructive changes)
create table if not exists public.ai_approval_requests (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.ai_businesses(id) on delete cascade,
  project_id uuid references public.ai_projects(id) on delete set null,
  task_id uuid references public.ai_agent_tasks(id) on delete set null,
  event_id uuid references public.ai_domain_events(event_id) on delete set null,
  action_type text not null
    check (action_type in (
      'outbound_sales_message',
      'final_quotation',
      'discount_outside_limit',
      'customer_commitment',
      'manual_payment_verification',
      'production_website_publish',
      'destructive_db_or_domain_change'
    )),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  summary text not null,
  blocking_reason text not null,
  requested_discount_pct numeric(5,2),
  reviewed_at timestamptz,
  reviewer_note text,
  created_at timestamptz not null default now()
);

create index if not exists idx_ai_approval_requests_pending
  on public.ai_approval_requests (status, created_at desc)
  where status = 'pending';

create index if not exists idx_ai_approval_requests_business_id
  on public.ai_approval_requests (business_id);

-- 6. Privacy-safe orchestrator telemetry (zero customer PII)
create table if not exists public.ai_agent_runs (
  run_id text primary key,
  created_at timestamptz not null default now(),
  status text not null,
  execution_mode text not null,
  model_used text not null,
  primary_service text not null,
  lead_tier text not null,
  package_id text not null,
  one_time_low_inr integer not null,
  one_time_high_inr integer not null,
  approval_count integer not null,
  tool_call_count integer not null,
  total_tokens integer not null,
  estimated_cost_usd numeric not null,
  duration_ms integer not null
);

create index if not exists idx_ai_agent_runs_created_at
  on public.ai_agent_runs (created_at desc);

-- =============================================================================
-- Row-Level Security: Enabled everywhere; default-deny for anon & authenticated.
-- Only backend Next.js API routes using server-side SUPABASE_SECRET_KEY access
-- these tables until owner Supabase Auth policies are added in a future phase.
-- =============================================================================
alter table public.ai_businesses enable row level security;
alter table public.ai_projects enable row level security;
alter table public.ai_agent_tasks enable row level security;
alter table public.ai_domain_events enable row level security;
alter table public.ai_approval_requests enable row level security;
alter table public.ai_agent_runs enable row level security;

revoke all on public.ai_businesses from anon, authenticated;
revoke all on public.ai_projects from anon, authenticated;
revoke all on public.ai_agent_tasks from anon, authenticated;
revoke all on public.ai_domain_events from anon, authenticated;
revoke all on public.ai_approval_requests from anon, authenticated;
revoke all on public.ai_agent_runs from anon, authenticated;
