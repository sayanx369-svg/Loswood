-- ============================================================================
-- Losewood Supabase Foundation — Development RLS & Integrity Test Suite
-- Runs inside a rollback-safe transaction against an isolated dev database.
-- ============================================================================

begin;

-- 1. Verify all 13 required tables exist and have RLS enabled
do $$
declare
  expected_tables text[] := array[
    'profiles',
    'leads',
    'business_profiles',
    'website_audits',
    'audit_findings',
    'pricing_packages',
    'pricing_addons',
    'proposals',
    'conversations',
    'projects',
    'agent_runs',
    'approval_requests',
    'audit_logs'
  ];
  t text;
  rls_on boolean;
begin
  foreach t in array expected_tables loop
    select c.relrowsecurity into rls_on
    from pg_class c
    join pg_namespace n on n.oid = c.relnamespace
    where n.nspname = 'public' and c.relname = t and c.relkind = 'r';

    if rls_on is null then
      raise exception 'TEST FAIL: Table public.% does not exist', t;
    end if;
    if not rls_on then
      raise exception 'TEST FAIL: RLS is NOT enabled on public.%', t;
    end if;
  end loop;
  raise notice 'PASS: All 13 tables exist with RLS enabled.';
end $$;

-- 2. Verify zero unindexed foreign keys across public schema
do $$
declare
  missing_fk_count integer;
begin
  select count(*) into missing_fk_count
  from pg_constraint c
  join pg_attribute a on a.attrelid = c.conrelid and a.attnum = any(c.conkey)
  join pg_class cl on cl.oid = c.conrelid
  join pg_namespace n on n.oid = cl.relnamespace
  where n.nspname = 'public'
    and c.contype = 'f'
    and not exists (
      select 1 from pg_index i
      where i.indrelid = c.conrelid
        and a.attnum = any(i.indkey)
    );

  if missing_fk_count > 0 then
    raise exception 'TEST FAIL: Found % unindexed foreign key column(s)', missing_fk_count;
  end if;
  raise notice 'PASS: Every foreign key column is indexed.';
end $$;

-- 3. Verify created_at and updated_at exist on all 13 tables
do $$
declare
  bad_count integer;
begin
  select count(*) into bad_count
  from (
    select unnest(array[
      'profiles','leads','business_profiles','website_audits','audit_findings',
      'pricing_packages','pricing_addons','proposals','conversations','projects',
      'agent_runs','approval_requests','audit_logs'
    ]) as tbl
  ) t
  where not exists (
    select 1 from information_schema.columns col
    where col.table_schema = 'public' and col.table_name = t.tbl and col.column_name = 'created_at'
  ) or not exists (
    select 1 from information_schema.columns col
    where col.table_schema = 'public' and col.table_name = t.tbl and col.column_name = 'updated_at'
  );

  if bad_count > 0 then
    raise exception 'TEST FAIL: % table(s) missing created_at or updated_at', bad_count;
  end if;
  raise notice 'PASS: All 13 tables have created_at and updated_at.';
end $$;

-- 4. Seed ephemeral test fixtures inside rolled-back test transaction
insert into auth.users (id, email, raw_user_meta_data, raw_app_meta_data) values
  ('11111111-1111-1111-1111-111111111111', 'client-a@test.local', '{"full_name":"Client A","role":"admin"}'::jsonb, '{}'::jsonb),
  ('22222222-2222-2222-2222-222222222222', 'client-b@test.local', '{"full_name":"Client B"}'::jsonb, '{}'::jsonb),
  ('99999999-9999-9999-9999-999999999999', 'admin@test.local', '{"full_name":"Agency Admin"}'::jsonb, '{"role":"admin"}'::jsonb);

-- Confirm trigger ignored raw_user_meta_data.role = 'admin' for client-a!
do $$
declare
  r public.user_role;
begin
  select role into r from public.profiles where id = '11111111-1111-1111-1111-111111111111';
  if r <> 'client' then
    raise exception 'TEST FAIL: handle_new_auth_user allowed user_metadata role escalation (%)', r;
  end if;
  update public.profiles set role = 'admin' where id = '99999999-9999-9999-9999-999999999999';
  raise notice 'PASS: New signup forced to client role despite spoofed user_metadata.';
end $$;

-- Seed catalog, businesses, leads, audits, proposals, projects, conversations, runs, approvals, logs
insert into public.pricing_packages (id, slug, code, service_slug, name, starting_price_inr, base_page_count, delivery_time_label, summary, is_active) values
  ('aaaaaaaa-0000-0000-0000-000000000001', 'pkg-active', 'PKG-T1', 'website-development', 'Active Pkg', 14999, 5, '7-10 days', 'Active summary', true),
  ('aaaaaaaa-0000-0000-0000-000000000002', 'pkg-hidden', 'PKG-T2', 'website-development', 'Hidden Pkg', 99999, 5, '7-10 days', 'Inactive summary', false);

insert into public.pricing_addons (id, slug, name, price_inr, billing_type, description, is_active) values
  ('bbbbbbbb-0000-0000-0000-000000000001', 'addon-active', 'Active Addon', 2000, 'one_time', 'Active addon', true),
  ('bbbbbbbb-0000-0000-0000-000000000002', 'addon-hidden', 'Hidden Addon', 5000, 'one_time', 'Hidden addon', false);

insert into public.business_profiles (id, owner_id, business_name) values
  ('c1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'Alpha Cafe'),
  ('c2222222-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'Beta Clinic');

insert into public.leads (id, reference_id, profile_id, business_profile_id, name, email) values
  ('d1111111-0000-0000-0000-000000000001', 'LW-TEST-A', '11111111-1111-1111-1111-111111111111', 'c1111111-0000-0000-0000-000000000001', 'Client A', 'client-a@test.local'),
  ('d2222222-0000-0000-0000-000000000002', 'LW-TEST-B', '22222222-2222-2222-2222-222222222222', 'c2222222-0000-0000-0000-000000000002', 'Client B', 'client-b@test.local');

insert into public.website_audits (id, business_profile_id, lead_id, owner_id, target_url, status, overall_score, is_shared_with_client) values
  ('e1111111-0000-0000-0000-000000000001', 'c1111111-0000-0000-0000-000000000001', 'd1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'https://alpha.example', 'completed', 82, true),
  ('e1111111-0000-0000-0000-000000000002', 'c1111111-0000-0000-0000-000000000001', 'd1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'https://alpha-draft.example', 'completed', 41, false),
  ('e2222222-0000-0000-0000-000000000001', 'c2222222-0000-0000-0000-000000000002', 'd2222222-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'https://beta.example', 'completed', 90, true);

insert into public.audit_findings (id, audit_id, category, severity, title, description) values
  ('f1111111-0000-0000-0000-000000000001', 'e1111111-0000-0000-0000-000000000001', 'seo', 'medium', 'Shared Finding', 'Visible to Client A'),
  ('f1111111-0000-0000-0000-000000000002', 'e1111111-0000-0000-0000-000000000002', 'security', 'high', 'Internal Unshared Finding', 'Must stay hidden'),
  ('f2222222-0000-0000-0000-000000000001', 'e2222222-0000-0000-0000-000000000001', 'seo', 'low', 'Client B Finding', 'Hidden from A');

insert into public.proposals (id, proposal_number, lead_id, business_profile_id, client_id, pricing_package_id, created_by, title, status, scope_summary, total_inr) values
  ('71111111-0000-0000-0000-000000000001', 'PROP-A-SENT', 'd1111111-0000-0000-0000-000000000001', 'c1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', 'Alpha Proposal', 'sent', 'Scope', 14999),
  ('71111111-0000-0000-0000-000000000002', 'PROP-A-DRAFT', 'd1111111-0000-0000-0000-000000000001', 'c1111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'aaaaaaaa-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', 'Alpha Draft', 'draft', 'Draft scope', 19999),
  ('72222222-0000-0000-0000-000000000001', 'PROP-B-SENT', 'd2222222-0000-0000-0000-000000000002', 'c2222222-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', 'aaaaaaaa-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', 'Beta Proposal', 'sent', 'Scope', 14999);

insert into public.projects (id, project_code, client_id, business_profile_id, lead_id, proposal_id, pricing_package_id, title, status, current_journey_step) values
  ('81111111-0000-0000-0000-000000000001', 'PRJ-A', '11111111-1111-1111-1111-111111111111', 'c1111111-0000-0000-0000-000000000001', 'd1111111-0000-0000-0000-000000000001', '71111111-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000001', 'Alpha Build', 'in_progress', 6),
  ('82222222-0000-0000-0000-000000000001', 'PRJ-B', '22222222-2222-2222-2222-222222222222', 'c2222222-0000-0000-0000-000000000002', 'd2222222-0000-0000-0000-000000000002', '72222222-0000-0000-0000-000000000001', 'aaaaaaaa-0000-0000-0000-000000000001', 'Beta Build', 'scoping', 2);

insert into public.conversations (id, client_id, lead_id, project_id, channel, subject, is_internal) values
  ('51111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', 'd1111111-0000-0000-0000-000000000001', '81111111-0000-0000-0000-000000000001', 'portal', 'Public Portal Thread', false),
  ('51111111-0000-0000-0000-000000000002', '11111111-1111-1111-1111-111111111111', 'd1111111-0000-0000-0000-000000000001', '81111111-0000-0000-0000-000000000001', 'portal', 'Internal Agency Notes', true),
  ('52222222-0000-0000-0000-000000000001', '22222222-2222-2222-2222-222222222222', 'd2222222-0000-0000-0000-000000000002', '82222222-0000-0000-0000-000000000001', 'portal', 'Beta Thread', false);

insert into public.agent_runs (id, agent_name, trigger_source, status, lead_id) values
  ('61111111-0000-0000-0000-000000000001', 'intake-triage', 'api_route', 'succeeded', 'd1111111-0000-0000-0000-000000000001');

insert into public.approval_requests (id, request_type, status, title, summary, agent_run_id, project_id, assigned_to, client_visible) values
  ('41111111-0000-0000-0000-000000000001', 'staging_signoff', 'pending', 'Staging Review', 'Please approve staging build', null, '81111111-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', true),
  ('41111111-0000-0000-0000-000000000002', 'outbound_reply', 'pending', 'Internal Reply Gate', 'Internal admin check', '61111111-0000-0000-0000-000000000001', '81111111-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', false);

insert into public.audit_logs (id, actor_id, actor_role, action, entity_table, entity_id) values
  ('31111111-0000-0000-0000-000000000001', '99999999-9999-9999-9999-999999999999', 'admin', 'lead.created', 'leads', 'd1111111-0000-0000-0000-000000000001');

-- 5. Test ANON access
set local role anon;
select set_config('request.jwt.claims', '{}', true);

do $$
declare
  cnt integer;
begin
  select count(*) into cnt from public.pricing_packages;
  if cnt <> 1 then raise exception 'TEST FAIL: anon expected 1 active package, got %', cnt; end if;

  select count(*) into cnt from public.pricing_addons;
  if cnt <> 1 then raise exception 'TEST FAIL: anon expected 1 active addon, got %', cnt; end if;

  begin
    perform count(*) from public.profiles;
    raise exception 'TEST FAIL: anon should be denied SELECT on profiles';
  exception when insufficient_privilege then null;
  end;

  begin
    perform count(*) from public.leads;
    raise exception 'TEST FAIL: anon should be denied SELECT on leads';
  exception when insufficient_privilege then null;
  end;

  begin
    perform count(*) from public.agent_runs;
    raise exception 'TEST FAIL: anon should be denied SELECT on agent_runs';
  exception when insufficient_privilege then null;
  end;

  begin
    perform count(*) from public.audit_logs;
    raise exception 'TEST FAIL: anon should be denied SELECT on audit_logs';
  exception when insufficient_privilege then null;
  end;

  raise notice 'PASS: anon sees only active catalog and is denied all private tables.';
end $$;

reset role;

-- 6. Test CLIENT A isolation, anti-escalation, and selective visibility
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated","app_metadata":{}}', true);

do $$
declare
  cnt integer;
begin
  select count(*) into cnt from public.profiles;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 profile, got %', cnt; end if;

  select count(*) into cnt from public.business_profiles;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 business, got %', cnt; end if;

  select count(*) into cnt from public.leads;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 lead, got %', cnt; end if;

  select count(*) into cnt from public.website_audits;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 shared audit, got %', cnt; end if;

  select count(*) into cnt from public.audit_findings;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 shared finding, got %', cnt; end if;

  select count(*) into cnt from public.proposals;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 sent proposal (no drafts/other clients), got %', cnt; end if;

  select count(*) into cnt from public.projects;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 project, got %', cnt; end if;

  select count(*) into cnt from public.conversations;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 non-internal conversation, got %', cnt; end if;

  select count(*) into cnt from public.approval_requests;
  if cnt <> 1 then raise exception 'TEST FAIL: client A should see only 1 client-visible approval, got %', cnt; end if;

  select count(*) into cnt from public.agent_runs;
  if cnt <> 0 then raise exception 'TEST FAIL: client A saw % agent_runs rows (expected 0)', cnt; end if;

  select count(*) into cnt from public.audit_logs;
  if cnt <> 0 then raise exception 'TEST FAIL: client A saw % audit_logs rows (expected 0)', cnt; end if;

  -- Attempt privilege escalation on own profile
  begin
    update public.profiles set role = 'admin' where id = '11111111-1111-1111-1111-111111111111';
    raise exception 'TEST FAIL: client A escalated profile role to admin!';
  exception when insufficient_privilege then null;
  end;

  -- Attempt direct lead insertion from client
  begin
    insert into public.leads (reference_id, name, email) values ('LW-SPOOF', 'Spoof', 'spoof@example.com');
    raise exception 'TEST FAIL: client A inserted directly into leads!';
  exception when insufficient_privilege then null;
  end;

  -- Attempt tampering payload during approval signoff
  begin
    update public.approval_requests set status = 'approved', payload = '{"hacked":true}'::jsonb where id = '41111111-0000-0000-0000-000000000001';
    raise exception 'TEST FAIL: client A tampered with approval payload!';
  exception when insufficient_privilege then null;
  end;

  -- Valid staging approval signoff by assigned client A
  update public.approval_requests
  set status = 'approved', decision_note = 'Looks good'
  where id = '41111111-0000-0000-0000-000000000001';

  raise notice 'PASS: Client A tenant isolation, anti-escalation, and approval signoff verified.';
end $$;

reset role;

-- 7. Test ADMIN operational access & audit_logs immutability
set local role authenticated;
select set_config('request.jwt.claims', '{"sub":"99999999-9999-9999-9999-999999999999","role":"authenticated","app_metadata":{"role":"admin"}}', true);

do $$
declare
  cnt integer;
begin
  select count(*) into cnt from public.profiles;
  if cnt <> 3 then raise exception 'TEST FAIL: admin expected 3 profiles, got %', cnt; end if;

  select count(*) into cnt from public.website_audits;
  if cnt <> 3 then raise exception 'TEST FAIL: admin expected 3 audits, got %', cnt; end if;

  select count(*) into cnt from public.proposals;
  if cnt <> 3 then raise exception 'TEST FAIL: admin expected 3 proposals, got %', cnt; end if;

  select count(*) into cnt from public.agent_runs;
  if cnt <> 1 then raise exception 'TEST FAIL: admin expected 1 agent_run, got %', cnt; end if;

  select count(*) into cnt from public.audit_logs;
  if cnt <> 1 then raise exception 'TEST FAIL: admin expected 1 audit_log, got %', cnt; end if;

  -- Confirm even admin cannot mutate/delete audit_logs via PostgREST role
  begin
    delete from public.audit_logs where id = '31111111-0000-0000-0000-000000000001';
    raise exception 'TEST FAIL: admin deleted immutable audit_log row!';
  exception when insufficient_privilege then null;
  end;

  raise notice 'PASS: Admin operational access and audit_logs immutability verified.';
end $$;

reset role;
rollback;
