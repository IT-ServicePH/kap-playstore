create table if not exists apps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  developer text default '',
  category text not null default 'apps' check (category in ('apps','games','movies','books')),
  section text not null default 'suggested' check (section in ('featured','suggested','top')),
  rating numeric(2,1) default 4.0,
  icon_url text default '',
  store_url text default '',
  description text default '',
  published boolean not null default true,
  created_at timestamptz default now()
);
alter table apps enable row level security;
-- public can only read published rows; writes go through the admin API (service role)
create policy "public read published" on apps for select using (published = true);
insert into apps (name,developer,category,section,rating) values
 ('YouTube Music','Google LLC','apps','featured',4.0),
 ('Google Home','Google LLC','apps','featured',4.0),
 ('TextNow: Free Texting','TextNow Inc.','apps','suggested',4.4),
 ('Amazon Shopping','Amazon Mobile','apps','suggested',4.3),
 ('Puzzle Quest','KAP Studio','games','top',4.6);
