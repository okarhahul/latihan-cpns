-- CAT CPNS Simulator — Supabase Cloud Tracking Schema (Free Tier, Tanpa Kartu Kredit)
-- Jalankan SQL ini sekali saja di Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists public.cat_users (
  user_key text primary key,
  name text not null,
  email text not null,
  is_demo boolean not null default false,
  target_agency text not null default 'Instansi Pusat / Daerah',
  target_formation text not null default 'Formasi Umum CPNS',
  device_type text not null default 'Laptop / Desktop',
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now()
);

create table if not exists public.cat_attempts (
  id bigint generated always as identity primary key,
  user_key text not null references public.cat_users(user_key) on delete cascade,
  mode text not null,
  title text not null,
  total_score integer not null default 0,
  max_score integer not null default 0,
  projected_bkn_score integer,
  passed_pg boolean not null default false,
  completed_at timestamptz not null default now()
);

create index if not exists idx_cat_attempts_user_key on public.cat_attempts(user_key);
create index if not exists idx_cat_users_last_seen on public.cat_users(last_seen_at desc);

-- Kunci akses publik langsung (hanya server Vercel dengan SUPABASE_SERVICE_ROLE_KEY yang bisa baca/tulis)
alter table public.cat_users enable row level security;
alter table public.cat_attempts enable row level security;

grant usage on schema public to service_role;
grant all privileges on table public.cat_users, public.cat_attempts to service_role;
grant usage, select on all sequences in schema public to service_role;
