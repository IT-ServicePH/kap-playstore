-- Run once in the Supabase SQL Editor after app-downloads.sql.
-- Stores limited device/browser metadata only; no IP address or raw user-agent.

alter table public.app_download_events
  add column if not exists device_model text not null default 'Unknown',
  add column if not exists device_type text not null default 'Unknown',
  add column if not exists os_name text not null default 'Unknown',
  add column if not exists os_version text not null default 'Unknown',
  add column if not exists browser_name text not null default 'Unknown';

alter table public.app_download_events enable row level security;
revoke all on public.app_download_events from anon, authenticated;
grant all on public.app_download_events to service_role;
