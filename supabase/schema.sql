-- =============================================================================
-- Sezonac (sezonac.app) — Supabase / PostgreSQL Schema
-- =============================================================================
-- Pokrenite ovaj fajl u Supabase SQL Editoru prilikom prelaska sa localStorage
-- demo adaptera na produkcijsku Supabase bazu.
-- Napomena: Prije produkcije pregledajte i po potrebi prilagodite RLS politike.
-- =============================================================================

create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Trigger helper za updated_at (fiksiran search_path radi sigurnosti)
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- -----------------------------------------------------------------------------
-- 2. Tablica: jobs (oglasi za sezonske poslove)
-- -----------------------------------------------------------------------------
create table if not exists public.jobs (
  id text primary key default ('oglas-' || replace(gen_random_uuid()::text, '-', '')),
  title text not null,
  position text not null,
  category text not null,
  employer_name text not null,
  employer_type text not null default '',
  employer_oib text,
  region text not null check (
    region in (
      'juzna-dalmacija',
      'srednja-dalmacija',
      'sjeverna-dalmacija',
      'kvarner-otoci',
      'istra',
      'kontinent-zimska'
    )
  ),
  city text not null,
  salary_min integer not null check (salary_min > 0),
  salary_max integer not null check (salary_max >= salary_min),
  tips_info text not null default '',
  has_tips boolean not null default false,
  registration_type text not null check (registration_type in ('full', 'base_plus_bonus')),
  registration_note text not null default '',
  daily_hours numeric(4, 1) not null default 8.0 check (daily_hours > 0 and daily_hours <= 16),
  weekly_day_off boolean not null default true,
  hours_note text not null default '',
  accommodation_type text not null check (accommodation_type in ('free', 'subsidized', 'none')),
  accommodation_deduction integer,
  persons_per_room integer not null default 2 check (persons_per_room >= 0),
  distance_to_work text not null default '',
  has_ac_and_wifi boolean not null default true,
  accommodation_note text not null default '',
  meals_included boolean not null default false,
  meals_per_day integer not null default 0 check (meals_per_day >= 0 and meals_per_day <= 4),
  permit_status text not null check (permit_status in ('employer_handles', 'eu_required', 'student')),
  visa_medical_cost_covered boolean not null default true,
  visa_medical_note text not null default '',
  travel_cost_covered boolean not null default false,
  travel_cost_note text not null default '',
  contract_period text not null,
  extension_possible boolean not null default false,
  target_countries text[] not null default array['bih', 'srb', 'mk'],
  description text not null,
  requirements text[] not null default '{}',
  contact_person text not null,
  phone text not null,
  whatsapp text not null,
  viber text not null,
  email text,
  verified boolean not null default false,
  featured boolean not null default false,
  urgent boolean not null default false,
  package_type text not null default 'basic' check (package_type in ('basic', 'featured', 'urgent')),
  response_time text not null default 'Odgovor unutar 24h',
  status text not null default 'pending' check (status in ('active', 'pending', 'rejected')),
  posted_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists jobs_status_region_position_idx
  on public.jobs (status, region, position);

create index if not exists jobs_salary_max_idx
  on public.jobs (salary_max desc)
  where status = 'active';

create index if not exists jobs_posted_at_idx
  on public.jobs (posted_at desc);

drop trigger if exists set_jobs_updated_at on public.jobs;
create trigger set_jobs_updated_at
  before update on public.jobs
  for each row
  execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 3. Tablica: worker_profiles (baza slobodnih sezonskih radnika)
-- -----------------------------------------------------------------------------
create table if not exists public.worker_profiles (
  id text primary key default ('radnik-' || replace(gen_random_uuid()::text, '-', '')),
  name text not null,
  age integer not null check (age >= 18 and age <= 75),
  country text not null check (country in ('bih', 'srb', 'mk')),
  city text not null,
  desired_positions text[] not null default '{}',
  experience text not null check (experience in ('none', '1-2', '3+')),
  experience_seasons_label text not null,
  permit_status text not null check (permit_status in ('needs_permit', 'eu_passport')),
  available_from text not null,
  available_to text not null,
  preferred_regions text[] not null default '{}',
  min_net_salary integer not null check (min_net_salary >= 0),
  languages text[] not null default '{}',
  skills text[] not null default '{}',
  bio text not null,
  phone text not null,
  hide_phone_for_unverified boolean not null default true,
  status text not null default 'active' check (status in ('active', 'pending', 'hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists worker_profiles_status_country_permit_idx
  on public.worker_profiles (status, country, permit_status);

create index if not exists worker_profiles_positions_gin_idx
  on public.worker_profiles using gin (desired_positions);

create index if not exists worker_profiles_regions_gin_idx
  on public.worker_profiles using gin (preferred_regions);

drop trigger if exists set_worker_profiles_updated_at on public.worker_profiles;
create trigger set_worker_profiles_updated_at
  before update on public.worker_profiles
  for each row
  execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 4. Tablica: job_reports (prijave nepravilnosti za oglase)
-- -----------------------------------------------------------------------------
create table if not exists public.job_reports (
  id text primary key default ('report-' || replace(gen_random_uuid()::text, '-', '')),
  job_id text not null references public.jobs (id) on delete cascade,
  job_title text not null,
  employer_name text not null,
  reason text not null check (reason in ('fake_salary_scam', 'expired', 'inappropriate', 'other')),
  comment text,
  status text not null default 'open' check (status in ('open', 'dismissed', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists job_reports_status_created_idx
  on public.job_reports (status, created_at desc);

create index if not exists job_reports_job_id_idx
  on public.job_reports (job_id);

drop trigger if exists set_job_reports_updated_at on public.job_reports;
create trigger set_job_reports_updated_at
  before update on public.job_reports
  for each row
  execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 5. Tablica: job_alerts (dojave za nove oglase bez obaveznog naloga)
-- -----------------------------------------------------------------------------
create table if not exists public.job_alerts (
  id text primary key default ('alert-' || replace(gen_random_uuid()::text, '-', '')),
  region text not null default 'sve',
  position text not null default 'sve',
  channel text not null check (channel in ('whatsapp', 'viber', 'email')),
  contact text not null,
  created_at timestamptz not null default now()
);

create index if not exists job_alerts_region_position_idx
  on public.job_alerts (region, position);

-- -----------------------------------------------------------------------------
-- 6. Tablica: contact_messages (poruke sa /kontakt stranice)
-- -----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id text primary key default ('msg-' || replace(gen_random_uuid()::text, '-', '')),
  name text not null,
  contact text not null,
  topic text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 7. Row-Level Security (RLS) — početni predložak za produkciju
-- -----------------------------------------------------------------------------
alter table public.jobs enable row level security;
alter table public.worker_profiles enable row level security;
alter table public.job_reports enable row level security;
alter table public.job_alerts enable row level security;
alter table public.contact_messages enable row level security;

-- Javno čitanje samo aktivnih oglasa i aktivnih profila radnika
drop policy if exists jobs_public_read on public.jobs;
create policy jobs_public_read
  on public.jobs
  for select
  to anon, authenticated
  using (status = 'active');

-- Svako može poslati novi oglas na pregled (obavezno status = 'pending')
drop policy if exists jobs_public_insert_pending on public.jobs;
create policy jobs_public_insert_pending
  on public.jobs
  for insert
  to anon, authenticated
  with check (status = 'pending' and verified = false);

-- Admin upravljanje oglasima (putem Supabase Auth app_metadata.role = 'admin')
drop policy if exists jobs_admin_all on public.jobs;
create policy jobs_admin_all
  on public.jobs
  for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Javno čitanje samo aktivnih profila radnika
-- (Za dodatnu zaštitu brojeva telefona, razmotrite odvojeni RPC ili view bez phone polja)
drop policy if exists workers_public_read on public.worker_profiles;
create policy workers_public_read
  on public.worker_profiles
  for select
  to anon, authenticated
  using (status = 'active');

drop policy if exists workers_public_insert on public.worker_profiles;
create policy workers_public_insert
  on public.worker_profiles
  for insert
  to anon, authenticated
  with check (status in ('active', 'pending'));

drop policy if exists workers_admin_all on public.worker_profiles;
create policy workers_admin_all
  on public.worker_profiles
  for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

-- Prijave oglasa, dojave i kontakt poruke: javni insert, pregled samo za admina
drop policy if exists reports_public_insert on public.job_reports;
create policy reports_public_insert
  on public.job_reports
  for insert
  to anon, authenticated
  with check (status = 'open');

drop policy if exists reports_admin_all on public.job_reports;
create policy reports_admin_all
  on public.job_reports
  for all
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists alerts_public_insert on public.job_alerts;
create policy alerts_public_insert
  on public.job_alerts
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists alerts_admin_read on public.job_alerts;
create policy alerts_admin_read
  on public.job_alerts
  for select
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists contact_public_insert on public.contact_messages;
create policy contact_public_insert
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists contact_admin_read on public.contact_messages;
create policy contact_admin_read
  on public.contact_messages
  for select
  to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
