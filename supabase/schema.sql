create table if not exists public.apps (
  id bigint generated always as identity primary key,
  name text not null,
  developer text,
  category text default 'apps' check (category in ('apps','games','movies','books')),
  section text default 'suggested' check (section in ('featured','suggested','top')),
  rating numeric default 4.0,
  icon_url text,
  store_url text,
  description text,
  published boolean default true,
  created_at timestamptz default now()
);
alter table public.apps enable row level security;
create policy "Public read published" on public.apps for select using (published = true);
