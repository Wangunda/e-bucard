-- e-bucard database schema
-- Run this in the Supabase SQL editor (or via `supabase db push`) on a fresh project.

create extension if not exists "pgcrypto";

-- ========== profiles ==========
-- One row per user = their virtual business card.
-- id matches auth.users.id (1:1 with the authenticated account).
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  title text,
  company text,
  phone text,
  email text,
  website text,
  linkedin text,
  twitter text,
  qr_slug text not null unique default encode(gen_random_bytes(6), 'hex'),
  consented_at timestamptz,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Migrations for existing projects created before these columns existed.
alter table public.profiles add column if not exists consented_at timestamptz;
alter table public.profiles add column if not exists avatar_url text;

create index if not exists profiles_qr_slug_idx on public.profiles (qr_slug);

-- ========== connections ==========
-- One row per "card collected" event: owner_id scanned contact_id's card.
create table if not exists public.connections (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  contact_id uuid not null references public.profiles (id) on delete cascade,
  met_at text,
  note text,
  created_at timestamptz not null default now(),
  unique (owner_id, contact_id)
);

create index if not exists connections_owner_id_idx on public.connections (owner_id);

-- ========== updated_at trigger ==========
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

-- ========== new user -> empty profile row ==========
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();

-- ========== Base table grants ==========
-- RLS policies below restrict which *rows* anon/authenticated can touch, but
-- Postgres also requires the base table-level privilege to exist first.
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles to anon, authenticated;
grant select, insert, update, delete on public.connections to anon, authenticated;

-- ========== Row Level Security ==========
alter table public.profiles enable row level security;
alter table public.connections enable row level security;

-- Any profile can be read by anyone (a card is meant to be shown).
drop policy if exists "Profiles are publicly readable" on public.profiles;
create policy "Profiles are publicly readable"
  on public.profiles for select
  using (true);

-- Only the owner can create/update/delete their own profile row.
drop policy if exists "Users can insert their own profile" on public.profiles;
create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Users can update their own profile" on public.profiles;
create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

drop policy if exists "Users can delete their own profile" on public.profiles;
create policy "Users can delete their own profile"
  on public.profiles for delete
  using (auth.uid() = id);

-- Only the owner can see or add rows in their own connections list.
drop policy if exists "Users can view their own connections" on public.connections;
create policy "Users can view their own connections"
  on public.connections for select
  using (auth.uid() = owner_id);

drop policy if exists "Users can insert their own connections" on public.connections;
create policy "Users can insert their own connections"
  on public.connections for insert
  with check (auth.uid() = owner_id);

drop policy if exists "Users can update their own connections" on public.connections;
create policy "Users can update their own connections"
  on public.connections for update
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

drop policy if exists "Users can delete their own connections" on public.connections;
create policy "Users can delete their own connections"
  on public.connections for delete
  using (auth.uid() = owner_id);

-- ========== Storage: profile pictures (optional) ==========
-- Creates a public "avatars" bucket. Each file is stored at "<user id>/avatar.<ext>",
-- so RLS can restrict writes to the owner's own folder while reads stay public.
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

drop policy if exists "Avatar images are publicly readable" on storage.objects;
create policy "Avatar images are publicly readable"
  on storage.objects for select
  using (bucket_id = 'avatars');

drop policy if exists "Users can upload their own avatar" on storage.objects;
create policy "Users can upload their own avatar"
  on storage.objects for insert
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can update their own avatar" on storage.objects;
create policy "Users can update their own avatar"
  on storage.objects for update
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can delete their own avatar" on storage.objects;
create policy "Users can delete their own avatar"
  on storage.objects for delete
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
