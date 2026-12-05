-- ============================================================================
-- Migration 03: Leads, Website Audits, and Audit Findings
-- Modules: 2. leads, 4. website_audits, 5. audit_findings
-- ============================================================================

-- 2. leads (Inbound contact/quote/WhatsApp enquiries; public submissions run server-side)
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  profile_id uuid references public.profiles(id) on delete set null,
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  source public.lead_source not null default 'contact_form',
  status public.lead_status not null default 'new',
  name text not null,
  email text not null,
  phone text,
  company text,
  website_url text,
  topic text,
  services text[] not null default '{}',
  selected_package_slug text,
  requested_pages integer,
  estimated_low_inr integer,
  estimated_high_inr integer,
  budget_label text,
  timeline_label text,
  summary text,
  raw_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint leads_email_format_chk check (position('@' in email) > 1),
  constraint leads_pages_nonneg_chk check (requested_pages is null or requested_pages >= 0),
  constraint leads_est_low_nonneg_chk check (estimated_low_inr is null or estimated_low_inr >= 0),
  constraint leads_est_high_nonneg_chk check (estimated_high_inr is null or estimated_high_inr >= 0),
  constraint leads_est_range_chk check (
    estimated_low_inr is null or estimated_high_inr is null or estimated_high_inr >= estimated_low_inr
  )
);

create index if not exists leads_profile_id_idx on public.leads (profile_id);
create index if not exists leads_business_profile_id_idx on public.leads (business_profile_id);
create index if not exists leads_status_created_idx on public.leads (status, created_at desc);
create index if not exists leads_email_lower_idx on public.leads (lower(email));

drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute function public.set_updated_at();

alter table public.leads enable row level security;

-- Public contact/quote forms MUST insert server-side via service_role.
-- Customers may view only leads explicitly linked to their authenticated profile.
drop policy if exists leads_select_own_or_admin on public.leads;
create policy leads_select_own_or_admin
  on public.leads for select
  to authenticated
  using (profile_id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists leads_insert_admin_only on public.leads;
create policy leads_insert_admin_only
  on public.leads for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists leads_update_admin_only on public.leads;
create policy leads_update_admin_only
  on public.leads for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists leads_delete_admin_only on public.leads;
create policy leads_delete_admin_only
  on public.leads for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 4. website_audits (Technical/UX/SEO audits; unshared audits stay private to admin)
-- ============================================================================

create table if not exists public.website_audits (
  id uuid primary key default gen_random_uuid(),
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  owner_id uuid references public.profiles(id) on delete set null,
  target_url text not null,
  status public.audit_status not null default 'queued',
  overall_score integer,
  performance_score integer,
  seo_score integer,
  accessibility_score integer,
  summary text,
  is_shared_with_client boolean not null default false,
  raw_metrics jsonb not null default '{}'::jsonb,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint website_audits_overall_score_chk check (overall_score is null or (overall_score between 0 and 100)),
  constraint website_audits_perf_score_chk check (performance_score is null or (performance_score between 0 and 100)),
  constraint website_audits_seo_score_chk check (seo_score is null or (seo_score between 0 and 100)),
  constraint website_audits_a11y_score_chk check (accessibility_score is null or (accessibility_score between 0 and 100))
);

create index if not exists website_audits_business_profile_id_idx on public.website_audits (business_profile_id);
create index if not exists website_audits_lead_id_idx on public.website_audits (lead_id);
create index if not exists website_audits_owner_id_idx on public.website_audits (owner_id);
create index if not exists website_audits_status_created_idx on public.website_audits (status, created_at desc);

drop trigger if exists trg_website_audits_updated_at on public.website_audits;
create trigger trg_website_audits_updated_at
  before update on public.website_audits
  for each row execute function public.set_updated_at();

alter table public.website_audits enable row level security;

drop policy if exists website_audits_select_shared_owner_or_admin on public.website_audits;
create policy website_audits_select_shared_owner_or_admin
  on public.website_audits for select
  to authenticated
  using (
    (select private.is_admin())
    or (owner_id = (select auth.uid()) and is_shared_with_client = true)
  );

drop policy if exists website_audits_insert_admin_only on public.website_audits;
create policy website_audits_insert_admin_only
  on public.website_audits for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists website_audits_update_admin_only on public.website_audits;
create policy website_audits_update_admin_only
  on public.website_audits for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists website_audits_delete_admin_only on public.website_audits;
create policy website_audits_delete_admin_only
  on public.website_audits for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 5. audit_findings (Findings belonging to website_audits)
-- ============================================================================

create table if not exists public.audit_findings (
  id uuid primary key default gen_random_uuid(),
  audit_id uuid not null references public.website_audits(id) on delete cascade,
  category text not null,
  severity public.finding_severity not null default 'medium',
  title text not null,
  description text not null,
  recommendation text,
  page_path text,
  is_resolved boolean not null default false,
  evidence jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists audit_findings_audit_id_idx on public.audit_findings (audit_id);
create index if not exists audit_findings_audit_severity_idx on public.audit_findings (audit_id, severity);

drop trigger if exists trg_audit_findings_updated_at on public.audit_findings;
create trigger trg_audit_findings_updated_at
  before update on public.audit_findings
  for each row execute function public.set_updated_at();

alter table public.audit_findings enable row level security;

drop policy if exists audit_findings_select_shared_owner_or_admin on public.audit_findings;
create policy audit_findings_select_shared_owner_or_admin
  on public.audit_findings for select
  to authenticated
  using (
    (select private.is_admin())
    or exists (
      select 1
      from public.website_audits wa
      where wa.id = audit_findings.audit_id
        and wa.owner_id = (select auth.uid())
        and wa.is_shared_with_client = true
    )
  );

drop policy if exists audit_findings_insert_admin_only on public.audit_findings;
create policy audit_findings_insert_admin_only
  on public.audit_findings for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists audit_findings_update_admin_only on public.audit_findings;
create policy audit_findings_update_admin_only
  on public.audit_findings for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists audit_findings_delete_admin_only on public.audit_findings;
create policy audit_findings_delete_admin_only
  on public.audit_findings for delete
  to authenticated
  using ((select private.is_admin()));
