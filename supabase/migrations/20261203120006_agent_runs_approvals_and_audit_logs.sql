-- ============================================================================
-- Migration 06: Agent Runs, Approval Requests, and Audit Logs
-- Modules: 11. agent_runs, 12. approval_requests, 13. audit_logs
-- ============================================================================

-- 11. agent_runs (Strictly internal AI/workflow execution telemetry; admin/service-role only)
create table if not exists public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  agent_name text not null,
  trigger_source text not null,
  status public.agent_run_status not null default 'queued',
  lead_id uuid references public.leads(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  audit_id uuid references public.website_audits(id) on delete set null,
  initiated_by uuid references public.profiles(id) on delete set null,
  model_name text,
  input_payload jsonb not null default '{}'::jsonb,
  output_payload jsonb not null default '{}'::jsonb,
  error_message text,
  token_usage jsonb not null default '{}'::jsonb,
  duration_ms integer,
  started_at timestamptz not null default now(),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint agent_runs_duration_nonneg_chk check (duration_ms is null or duration_ms >= 0)
);

create index if not exists agent_runs_lead_id_idx on public.agent_runs (lead_id);
create index if not exists agent_runs_project_id_idx on public.agent_runs (project_id);
create index if not exists agent_runs_audit_id_idx on public.agent_runs (audit_id);
create index if not exists agent_runs_initiated_by_idx on public.agent_runs (initiated_by);
create index if not exists agent_runs_status_created_idx on public.agent_runs (status, created_at desc);
create index if not exists agent_runs_name_created_idx on public.agent_runs (agent_name, created_at desc);

drop trigger if exists trg_agent_runs_updated_at on public.agent_runs;
create trigger trg_agent_runs_updated_at
  before update on public.agent_runs
  for each row execute function public.set_updated_at();

alter table public.agent_runs enable row level security;

-- Strictly admin-only (and server-side service_role). Zero public or client access.
drop policy if exists agent_runs_admin_only_all on public.agent_runs;
create policy agent_runs_admin_only_all
  on public.agent_runs for all
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

-- ============================================================================
-- 12. approval_requests (Human-in-the-loop governance & client staging sign-offs)
-- ============================================================================

create table if not exists public.approval_requests (
  id uuid primary key default gen_random_uuid(),
  request_type text not null,
  status public.approval_status not null default 'pending',
  title text not null,
  summary text not null,
  agent_run_id uuid references public.agent_runs(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  proposal_id uuid references public.proposals(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  requested_by uuid references public.profiles(id) on delete set null,
  assigned_to uuid references public.profiles(id) on delete set null,
  decided_by uuid references public.profiles(id) on delete set null,
  client_visible boolean not null default false,
  payload jsonb not null default '{}'::jsonb,
  decision_note text,
  decided_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint approval_requests_type_chk check (
    request_type in (
      'proposal_send',
      'quote_override',
      'outbound_reply',
      'staging_signoff',
      'deployment',
      'automation_action'
    )
  )
);

create index if not exists approval_requests_agent_run_id_idx on public.approval_requests (agent_run_id);
create index if not exists approval_requests_lead_id_idx on public.approval_requests (lead_id);
create index if not exists approval_requests_proposal_id_idx on public.approval_requests (proposal_id);
create index if not exists approval_requests_project_id_idx on public.approval_requests (project_id);
create index if not exists approval_requests_requested_by_idx on public.approval_requests (requested_by);
create index if not exists approval_requests_assigned_to_idx on public.approval_requests (assigned_to);
create index if not exists approval_requests_decided_by_idx on public.approval_requests (decided_by);
create index if not exists approval_requests_status_created_idx on public.approval_requests (status, created_at desc);

drop trigger if exists trg_approval_requests_updated_at on public.approval_requests;
create trigger trg_approval_requests_updated_at
  before update on public.approval_requests
  for each row execute function public.set_updated_at();

-- Guard non-admin clients from altering approval payload/type/visibility when signing off.
-- Runs as SECURITY INVOKER so current_user reflects the true caller role (authenticated vs service_role/postgres).
create or replace function private.guard_approval_client_update()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('postgres', 'supabase_admin', 'service_role') or private.is_admin() then
    return new;
  end if;

  if old.status <> 'pending' then
    raise exception 'Permission denied: closed approval requests cannot be modified.'
      using errcode = '42501';
  end if;

  if new.request_type is distinct from old.request_type
     or new.title is distinct from old.title
     or new.summary is distinct from old.summary
     or new.payload is distinct from old.payload
     or new.client_visible is distinct from old.client_visible
     or new.assigned_to is distinct from old.assigned_to
     or new.project_id is distinct from old.project_id
     or new.proposal_id is distinct from old.proposal_id
     or new.status not in ('approved', 'rejected') then
    raise exception 'Permission denied: clients may only approve or reject assigned pending requests.'
      using errcode = '42501';
  end if;

  new.decided_by := (select auth.uid());
  new.decided_at := coalesce(new.decided_at, now());
  return new;
end;
$$;

revoke execute on function private.guard_approval_client_update() from public, anon;
grant execute on function private.guard_approval_client_update() to authenticated, service_role;

drop trigger if exists trg_approval_requests_guard_client on public.approval_requests;
create trigger trg_approval_requests_guard_client
  before update on public.approval_requests
  for each row execute function private.guard_approval_client_update();

alter table public.approval_requests enable row level security;

drop policy if exists approval_requests_select_client_visible_or_admin on public.approval_requests;
create policy approval_requests_select_client_visible_or_admin
  on public.approval_requests for select
  to authenticated
  using (
    (select private.is_admin())
    or (
      client_visible = true
      and (
        assigned_to = (select auth.uid())
        or exists (
          select 1
          from public.projects pr
          where pr.id = approval_requests.project_id
            and pr.client_id = (select auth.uid())
        )
      )
    )
  );

drop policy if exists approval_requests_insert_admin_only on public.approval_requests;
create policy approval_requests_insert_admin_only
  on public.approval_requests for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists approval_requests_update_assigned_client_or_admin on public.approval_requests;
create policy approval_requests_update_assigned_client_or_admin
  on public.approval_requests for update
  to authenticated
  using (
    (select private.is_admin())
    or (
      client_visible = true
      and status = 'pending'
      and assigned_to = (select auth.uid())
    )
  )
  with check (
    (select private.is_admin())
    or (
      client_visible = true
      and assigned_to = (select auth.uid())
      and status in ('approved', 'rejected')
    )
  );

drop policy if exists approval_requests_delete_admin_only on public.approval_requests;
create policy approval_requests_delete_admin_only
  on public.approval_requests for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 13. audit_logs (Immutable security & system event ledger; server writes, admin read)
-- ============================================================================

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_role text not null default 'system',
  action text not null,
  entity_table text not null,
  entity_id uuid,
  ip_address inet,
  user_agent text,
  changes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists audit_logs_actor_id_idx on public.audit_logs (actor_id);
create index if not exists audit_logs_entity_idx on public.audit_logs (entity_table, entity_id);
create index if not exists audit_logs_created_at_idx on public.audit_logs (created_at desc);

drop trigger if exists trg_audit_logs_updated_at on public.audit_logs;
create trigger trg_audit_logs_updated_at
  before update on public.audit_logs
  for each row execute function public.set_updated_at();

alter table public.audit_logs enable row level security;

-- Read-only for admins via PostgREST; writes performed server-side via service_role.
drop policy if exists audit_logs_select_admin_only on public.audit_logs;
create policy audit_logs_select_admin_only
  on public.audit_logs for select
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- Least-Privilege Table Grants Across All 13 Modules
-- ============================================================================

revoke all on all tables in schema public from public;
revoke all on all tables in schema public from anon;
revoke all on all tables in schema public from authenticated;

-- Public catalog tables (active rows readable by anon & authenticated; admin writes via RLS)
grant select on public.pricing_packages, public.pricing_addons to anon;
grant select, insert, update, delete on public.pricing_packages, public.pricing_addons to authenticated;

-- Authenticated operational tables (strictly row-scoped via RLS)
grant select, insert, update, delete on
  public.profiles,
  public.business_profiles,
  public.leads,
  public.website_audits,
  public.audit_findings,
  public.proposals,
  public.conversations,
  public.projects,
  public.agent_runs,
  public.approval_requests
to authenticated;

-- Immutable audit ledger: admins may SELECT only; server-side service_role appends
grant select on public.audit_logs to authenticated;

-- Full server-side access for service_role
grant all privileges on all tables in schema public to service_role;
