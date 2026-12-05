-- ============================================================================
-- Migration 01: Foundation Schemas, Extensions, Enums, and Trigger Helpers
-- Target: Losewood Supabase Database Foundation (PostgreSQL 17)
-- Safety: Additive & idempotent. Does not drop or alter existing objects.
-- ============================================================================

-- Ensure private schema exists for security-definer helpers (never exposed via Data API)
create schema if not exists private;

revoke all on schema private from public;
revoke all on schema private from anon;
revoke all on schema private from authenticated;

-- Ensure cryptographic UUID/random helpers are available in extensions schema
create schema if not exists extensions;
create extension if not exists pgcrypto with schema extensions;

-- Shared updated_at trigger helper (SECURITY INVOKER with empty search_path)
create or replace function public.set_updated_at()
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

-- ============================================================================
-- Domain Enums (created idempotently)
-- ============================================================================

do $$
begin
  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'user_role') then
    create type public.user_role as enum ('admin', 'client');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'lead_source') then
    create type public.lead_source as enum ('contact_form', 'quote_estimator', 'whatsapp_webhook', 'website_audit', 'manual');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'lead_status') then
    create type public.lead_status as enum ('new', 'reviewing', 'proposal_sent', 'approved', 'archived');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'audit_status') then
    create type public.audit_status as enum ('queued', 'running', 'completed', 'failed');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'finding_severity') then
    create type public.finding_severity as enum ('critical', 'high', 'medium', 'low', 'info');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'proposal_status') then
    create type public.proposal_status as enum ('draft', 'pending_approval', 'sent', 'accepted', 'rejected', 'expired');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'conversation_channel') then
    create type public.conversation_channel as enum ('web_chat', 'email', 'whatsapp', 'portal');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'conversation_status') then
    create type public.conversation_status as enum ('open', 'awaiting_client', 'awaiting_admin', 'resolved', 'archived');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'project_status') then
    create type public.project_status as enum ('scoping', 'in_progress', 'staging_review', 'launched', 'maintenance', 'paused', 'completed');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'agent_run_status') then
    create type public.agent_run_status as enum ('queued', 'running', 'awaiting_approval', 'succeeded', 'failed', 'cancelled');
  end if;

  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'approval_status') then
    create type public.approval_status as enum ('pending', 'approved', 'rejected', 'expired', 'cancelled');
  end if;
end $$;
