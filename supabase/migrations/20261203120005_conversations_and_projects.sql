-- ============================================================================
-- Migration 05: Conversations and Projects
-- Modules: 9. conversations, 10. projects
-- ============================================================================

-- 10. projects (Client build lifecycle aligned with 14-step Losewood journey)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  project_code text not null unique,
  client_id uuid not null references public.profiles(id) on delete restrict,
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  proposal_id uuid references public.proposals(id) on delete set null,
  pricing_package_id uuid references public.pricing_packages(id) on delete set null,
  title text not null,
  status public.project_status not null default 'scoping',
  current_journey_step integer not null default 1,
  staging_url text,
  production_domain text,
  kickoff_date date,
  target_launch_date date,
  launched_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint projects_journey_step_range_chk check (current_journey_step between 1 and 14)
);

create index if not exists projects_client_id_idx on public.projects (client_id);
create index if not exists projects_business_profile_id_idx on public.projects (business_profile_id);
create index if not exists projects_lead_id_idx on public.projects (lead_id);
create index if not exists projects_proposal_id_idx on public.projects (proposal_id);
create index if not exists projects_pricing_package_id_idx on public.projects (pricing_package_id);
create index if not exists projects_status_idx on public.projects (status);

drop trigger if exists trg_projects_updated_at on public.projects;
create trigger trg_projects_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;

drop policy if exists projects_select_own_or_admin on public.projects;
create policy projects_select_own_or_admin
  on public.projects for select
  to authenticated
  using (client_id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists projects_insert_admin_only on public.projects;
create policy projects_insert_admin_only
  on public.projects for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists projects_update_admin_only on public.projects;
create policy projects_update_admin_only
  on public.projects for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists projects_delete_admin_only on public.projects;
create policy projects_delete_admin_only
  on public.projects for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 9. conversations (Client threads; internal agency threads isolated via is_internal)
-- ============================================================================

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.profiles(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  project_id uuid references public.projects(id) on delete set null,
  channel public.conversation_channel not null default 'portal',
  status public.conversation_status not null default 'open',
  subject text,
  is_internal boolean not null default false,
  messages jsonb not null default '[]'::jsonb,
  last_message_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists conversations_client_id_idx on public.conversations (client_id);
create index if not exists conversations_lead_id_idx on public.conversations (lead_id);
create index if not exists conversations_project_id_idx on public.conversations (project_id);
create index if not exists conversations_status_last_msg_idx on public.conversations (status, last_message_at desc);

drop trigger if exists trg_conversations_updated_at on public.conversations;
create trigger trg_conversations_updated_at
  before update on public.conversations
  for each row execute function public.set_updated_at();

alter table public.conversations enable row level security;

drop policy if exists conversations_select_client_noninternal_or_admin on public.conversations;
create policy conversations_select_client_noninternal_or_admin
  on public.conversations for select
  to authenticated
  using (
    (select private.is_admin())
    or (client_id = (select auth.uid()) and is_internal = false)
  );

drop policy if exists conversations_insert_admin_only on public.conversations;
create policy conversations_insert_admin_only
  on public.conversations for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists conversations_update_admin_only on public.conversations;
create policy conversations_update_admin_only
  on public.conversations for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists conversations_delete_admin_only on public.conversations;
create policy conversations_delete_admin_only
  on public.conversations for delete
  to authenticated
  using ((select private.is_admin()));
