-- Private GitHub source repository URLs for KAP Playstore apps.
-- Run this once in Supabase SQL Editor.
create table if not exists public.app_repositories (
  app_id bigint primary key references public.apps(id) on delete cascade,
  repo_url text not null,
  updated_at timestamptz not null default now()
);
alter table public.app_repositories enable row level security;
revoke all on table public.app_repositories from anon, authenticated;
grant all on table public.app_repositories to service_role;