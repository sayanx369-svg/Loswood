-- ============================================================================
-- Migration 04: Pricing Packages, Pricing Add-ons, and Proposals
-- Modules: 6. pricing_packages, 7. pricing_addons, 8. proposals
-- ============================================================================

-- 6. pricing_packages (Active catalog visible publicly; writes admin-only)
create table if not exists public.pricing_packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  code text not null unique,
  service_slug text not null,
  name text not null,
  starting_price_inr integer not null,
  base_page_count integer not null default 1,
  delivery_time_label text not null,
  summary text not null,
  deliverables jsonb not null default '[]'::jsonb,
  not_included jsonb not null default '[]'::jsonb,
  is_highlighted boolean not null default false,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pricing_packages_price_nonneg_chk check (starting_price_inr >= 0),
  constraint pricing_packages_pages_nonneg_chk check (base_page_count >= 0)
);

create index if not exists pricing_packages_active_sort_idx
  on public.pricing_packages (is_active, sort_order);

drop trigger if exists trg_pricing_packages_updated_at on public.pricing_packages;
create trigger trg_pricing_packages_updated_at
  before update on public.pricing_packages
  for each row execute function public.set_updated_at();

alter table public.pricing_packages enable row level security;

drop policy if exists pricing_packages_select_active_public on public.pricing_packages;
create policy pricing_packages_select_active_public
  on public.pricing_packages for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists pricing_packages_select_all_admin on public.pricing_packages;
create policy pricing_packages_select_all_admin
  on public.pricing_packages for select
  to authenticated
  using ((select private.is_admin()));

drop policy if exists pricing_packages_insert_admin_only on public.pricing_packages;
create policy pricing_packages_insert_admin_only
  on public.pricing_packages for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists pricing_packages_update_admin_only on public.pricing_packages;
create policy pricing_packages_update_admin_only
  on public.pricing_packages for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists pricing_packages_delete_admin_only on public.pricing_packages;
create policy pricing_packages_delete_admin_only
  on public.pricing_packages for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 7. pricing_addons (Active catalog add-ons visible publicly; writes admin-only)
-- ============================================================================

create table if not exists public.pricing_addons (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  price_inr integer not null,
  billing_type text not null default 'one_time',
  description text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint pricing_addons_price_nonneg_chk check (price_inr >= 0),
  constraint pricing_addons_billing_type_chk check (billing_type in ('one_time', 'per_page', 'monthly'))
);

create index if not exists pricing_addons_active_sort_idx
  on public.pricing_addons (is_active, sort_order);

drop trigger if exists trg_pricing_addons_updated_at on public.pricing_addons;
create trigger trg_pricing_addons_updated_at
  before update on public.pricing_addons
  for each row execute function public.set_updated_at();

alter table public.pricing_addons enable row level security;

drop policy if exists pricing_addons_select_active_public on public.pricing_addons;
create policy pricing_addons_select_active_public
  on public.pricing_addons for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists pricing_addons_select_all_admin on public.pricing_addons;
create policy pricing_addons_select_all_admin
  on public.pricing_addons for select
  to authenticated
  using ((select private.is_admin()));

drop policy if exists pricing_addons_insert_admin_only on public.pricing_addons;
create policy pricing_addons_insert_admin_only
  on public.pricing_addons for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists pricing_addons_update_admin_only on public.pricing_addons;
create policy pricing_addons_update_admin_only
  on public.pricing_addons for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists pricing_addons_delete_admin_only on public.pricing_addons;
create policy pricing_addons_delete_admin_only
  on public.pricing_addons for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 8. proposals (Client quotes / Statements of Work; drafts hidden from clients)
-- ============================================================================

create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  proposal_number text not null unique,
  lead_id uuid references public.leads(id) on delete set null,
  business_profile_id uuid references public.business_profiles(id) on delete set null,
  client_id uuid references public.profiles(id) on delete restrict,
  pricing_package_id uuid references public.pricing_packages(id) on delete set null,
  created_by uuid references public.profiles(id) on delete set null,
  title text not null,
  status public.proposal_status not null default 'draft',
  scope_summary text not null,
  line_items jsonb not null default '[]'::jsonb,
  selected_addon_ids uuid[] not null default '{}',
  subtotal_inr integer not null default 0,
  discount_inr integer not null default 0,
  total_inr integer not null default 0,
  monthly_retainer_inr integer not null default 0,
  valid_until date,
  sent_at timestamptz,
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint proposals_subtotal_nonneg_chk check (subtotal_inr >= 0),
  constraint proposals_discount_nonneg_chk check (discount_inr >= 0),
  constraint proposals_total_nonneg_chk check (total_inr >= 0),
  constraint proposals_retainer_nonneg_chk check (monthly_retainer_inr >= 0)
);

create index if not exists proposals_lead_id_idx on public.proposals (lead_id);
create index if not exists proposals_business_profile_id_idx on public.proposals (business_profile_id);
create index if not exists proposals_client_id_idx on public.proposals (client_id);
create index if not exists proposals_pricing_package_id_idx on public.proposals (pricing_package_id);
create index if not exists proposals_created_by_idx on public.proposals (created_by);
create index if not exists proposals_status_created_idx on public.proposals (status, created_at desc);

drop trigger if exists trg_proposals_updated_at on public.proposals;
create trigger trg_proposals_updated_at
  before update on public.proposals
  for each row execute function public.set_updated_at();

alter table public.proposals enable row level security;

-- Draft / pending_approval proposals stay strictly hidden from clients until formally sent
drop policy if exists proposals_select_client_sent_or_admin on public.proposals;
create policy proposals_select_client_sent_or_admin
  on public.proposals for select
  to authenticated
  using (
    (select private.is_admin())
    or (
      client_id = (select auth.uid())
      and status in ('sent', 'accepted', 'rejected', 'expired')
    )
  );

drop policy if exists proposals_insert_admin_only on public.proposals;
create policy proposals_insert_admin_only
  on public.proposals for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists proposals_update_admin_only on public.proposals;
create policy proposals_update_admin_only
  on public.proposals for update
  to authenticated
  using ((select private.is_admin()))
  with check ((select private.is_admin()));

drop policy if exists proposals_delete_admin_only on public.proposals;
create policy proposals_delete_admin_only
  on public.proposals for delete
  to authenticated
  using ((select private.is_admin()));
