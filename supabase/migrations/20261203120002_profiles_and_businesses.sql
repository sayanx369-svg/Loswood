-- ============================================================================
-- Migration 02: Profiles & Business Profiles + Auth Security Helpers
-- Modules: 1. profiles, 3. business_profiles
-- ============================================================================

-- 1. profiles (1:1 with auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text,
  phone text,
  role public.user_role not null default 'client',
  is_active boolean not null default true,
  avatar_url text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_email_format_chk check (position('@' in email) > 1)
);

create unique index if not exists profiles_email_lower_uidx
  on public.profiles (lower(email));

create index if not exists profiles_role_active_idx
  on public.profiles (role, is_active);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Helper in private schema to safely evaluate admin access in RLS policies.
-- Never inspects user-editable user_metadata; checks auth.uid() + app_metadata OR locked profiles.role.
create or replace function private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select
    (select auth.uid()) is not null
    and (
      coalesce((select auth.jwt()) -> 'app_metadata' ->> 'role', '') = 'admin'
      or exists (
        select 1
        from public.profiles p
        where p.id = (select auth.uid())
          and p.role = 'admin'
          and p.is_active = true
      )
    );
$$;

grant usage on schema private to authenticated;
revoke execute on function private.is_admin() from public, anon;
grant execute on function private.is_admin() to authenticated, service_role;

-- Prevent non-admin / non-service users from escalating role or is_active on profiles.
-- Runs as SECURITY INVOKER so current_user reflects the true caller role (authenticated vs service_role/postgres).
create or replace function private.guard_profile_sensitive_columns()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if current_user in ('postgres', 'supabase_admin', 'service_role') then
    return new;
  end if;

  if (new.role is distinct from old.role or new.is_active is distinct from old.is_active)
     and not private.is_admin() then
    raise exception 'Permission denied: only administrators may change profile role or active status.'
      using errcode = '42501';
  end if;

  return new;
end;
$$;

revoke execute on function private.guard_profile_sensitive_columns() from public, anon;
grant execute on function private.guard_profile_sensitive_columns() to authenticated, service_role;

drop trigger if exists trg_profiles_guard_sensitive on public.profiles;
create trigger trg_profiles_guard_sensitive
  before update on public.profiles
  for each row execute function private.guard_profile_sensitive_columns();

-- Auto-create profile row on auth.users signup (always defaults to 'client')
create or replace function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    nullif(trim(coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', '')), ''),
    'client'
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

revoke execute on function private.handle_new_auth_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute function private.handle_new_auth_user();

alter table public.profiles enable row level security;

drop policy if exists profiles_select_own_or_admin on public.profiles;
create policy profiles_select_own_or_admin
  on public.profiles for select
  to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists profiles_update_own_or_admin on public.profiles;
create policy profiles_update_own_or_admin
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()) or (select private.is_admin()))
  with check (id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists profiles_insert_admin_only on public.profiles;
create policy profiles_insert_admin_only
  on public.profiles for insert
  to authenticated
  with check ((select private.is_admin()));

drop policy if exists profiles_delete_admin_only on public.profiles;
create policy profiles_delete_admin_only
  on public.profiles for delete
  to authenticated
  using ((select private.is_admin()));

-- ============================================================================
-- 3. business_profiles (Customer-owned businesses)
-- ============================================================================

create table if not exists public.business_profiles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete restrict,
  business_name text not null,
  industry text,
  website_url text,
  city text,
  state text,
  country text not null default 'India',
  gstin text,
  primary_contact_name text,
  primary_contact_email text,
  primary_contact_phone text,
  client_notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint business_profiles_name_nonempty_chk check (length(trim(business_name)) >= 2)
);

create index if not exists business_profiles_owner_id_idx
  on public.business_profiles (owner_id);

create index if not exists business_profiles_website_lower_idx
  on public.business_profiles (lower(website_url))
  where website_url is not null;

drop trigger if exists trg_business_profiles_updated_at on public.business_profiles;
create trigger trg_business_profiles_updated_at
  before update on public.business_profiles
  for each row execute function public.set_updated_at();

alter table public.business_profiles enable row level security;

drop policy if exists business_profiles_select_own_or_admin on public.business_profiles;
create policy business_profiles_select_own_or_admin
  on public.business_profiles for select
  to authenticated
  using (owner_id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists business_profiles_insert_own_or_admin on public.business_profiles;
create policy business_profiles_insert_own_or_admin
  on public.business_profiles for insert
  to authenticated
  with check (owner_id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists business_profiles_update_own_or_admin on public.business_profiles;
create policy business_profiles_update_own_or_admin
  on public.business_profiles for update
  to authenticated
  using (owner_id = (select auth.uid()) or (select private.is_admin()))
  with check (owner_id = (select auth.uid()) or (select private.is_admin()));

drop policy if exists business_profiles_delete_admin_only on public.business_profiles;
create policy business_profiles_delete_admin_only
  on public.business_profiles for delete
  to authenticated
  using ((select private.is_admin()));
