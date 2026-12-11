-- Add an optional public website URL for each KAP Playstore app.
-- Run this once in the Supabase SQL Editor for the project's database.
alter table public.apps
  add column if not exists website_url text;
