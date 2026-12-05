-- =============================================================================
-- Losewood Gemini AI Brain — Corrective Security & Persistence Hardening
-- Additive migration preserving 20261203000001_losewood_ai_brain.sql history.
-- Fixes:
--   A. Enforces strict append-only immutability on public.ai_domain_events and
--      moves mutable n8n delivery attempts into public.ai_event_deliveries.
--   B. Aligns public.ai_approval_requests.action_type CHECK constraint with
--      canonical TypeScript ApprovalActionType values.
--   D. Adds missing foreign-key indexes across ai_domain_events and
--      ai_approval_requests without duplicating existing indexes.
--   F. Adds non-negative checks, explicit RLS policies, and function REVOKEs.
-- =============================================================================

-- 1. Enforce strict append-only immutability on public.ai_domain_events
create or replace function public.prevent_ai_domain_event_mutation()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  raise exception 'public.ai_domain_events is append-only: % operations are prohibited', tg_op
    using errcode = '42501';
end;
$$;

revoke all on function public.set_ai_updated_at() from public;
revoke all on function public.prevent_ai_domain_event_mutation() from public;

drop trigger if exists trg_ai_domain_events_immutable on public.ai_domain_events;
create trigger trg_ai_domain_events_immutable
  before update or delete on public.ai_domain_events
  for each row execute function public.prevent_ai_domain_event_mutation();

-- 2. Separate mutable delivery/retry state into public.ai_event_deliveries
create table if not exists public.ai_event_deliveries (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.ai_domain_events(event_id) on delete restrict,
  destination_target text not null,
  attempt_number integer not null default 1 check (attempt_number >= 1),
  status text not null default 'pending'
    check (status in ('pending', 'retrying', 'delivered', 'failed', 'skipped')),
  http_status integer,
  error_message text,
  next_retry_at timestamptz,
  delivered_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, destination_target, attempt_number)
);

create index if not exists idx_ai_event_deliveries_event_time
  on public.ai_event_deliveries (event_id, created_at desc);

create index if not exists idx_ai_event_deliveries_retry_queue
  on public.ai_event_deliveries (status, next_retry_at)
  where status in ('pending', 'retrying');

drop trigger if exists trg_ai_event_deliveries_updated_at on public.ai_event_deliveries;
create trigger trg_ai_event_deliveries_updated_at
  before update on public.ai_event_deliveries
  for each row execute function public.set_ai_updated_at();

alter table public.ai_event_deliveries enable row level security;
revoke all on public.ai_event_deliveries from anon, authenticated;

-- 3. Align ai_approval_requests.action_type CHECK constraint with TypeScript
alter table public.ai_approval_requests
  drop constraint if exists ai_approval_requests_action_type_check;

alter table public.ai_approval_requests
  add constraint ai_approval_requests_action_type_check
  check (action_type in (
    'external_customer_message',
    'final_quotation',
    'discount_outside_limit',
    'customer_commitment',
    'payment_verification',
    'production_deployment',
    'destructive_db_or_domain_change',
    'payment_or_refund'
  ));

-- 4. Add missing foreign-key indexes (verified non-redundant with 000001)
create index if not exists idx_ai_domain_events_project_id
  on public.ai_domain_events (project_id)
  where project_id is not null;

create index if not exists idx_ai_approval_requests_project_id
  on public.ai_approval_requests (project_id)
  where project_id is not null;

create index if not exists idx_ai_approval_requests_task_id
  on public.ai_approval_requests (task_id)
  where task_id is not null;

create index if not exists idx_ai_approval_requests_event_id
  on public.ai_approval_requests (event_id)
  where event_id is not null;

-- 5. Add integrity checks on ai_agent_runs metrics
alter table public.ai_agent_runs
  drop constraint if exists ai_agent_runs_non_negative_checks;

alter table public.ai_agent_runs
  add constraint ai_agent_runs_non_negative_checks
  check (
    one_time_low_inr >= 0 and
    one_time_high_inr >= one_time_low_inr and
    approval_count >= 0 and
    tool_call_count >= 0 and
    total_tokens >= 0 and
    estimated_cost_usd >= 0 and
    duration_ms >= 0
  );

-- 6. Explicit default-deny RLS policies across all 7 tables (eliminates rls_enabled_no_policy)
do $$
declare
  tbl text;
begin
  foreach tbl in array array[
    'ai_businesses',
    'ai_projects',
    'ai_agent_tasks',
    'ai_domain_events',
    'ai_event_deliveries',
    'ai_approval_requests',
    'ai_agent_runs'
  ] loop
    execute format('drop policy if exists "deny_client_access_%1$s" on public.%1$s', tbl);
    execute format(
      'create policy "deny_client_access_%1$s" on public.%1$s for all to anon, authenticated using (false) with check (false)',
      tbl
    );
  end loop;
end;
$$;
