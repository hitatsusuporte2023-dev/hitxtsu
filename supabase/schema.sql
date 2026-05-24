-- Execute no SQL Editor do Supabase
create extension if not exists "pgcrypto";

create table if not exists public.profile_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  username text not null unique,
  nickname text not null default 'HITXTSU',
  description text not null default '',
  location text not null default '',
  avatar_url text not null default '',
  banner_url text not null default '',
  status_text text not null default 'online',
  badges text[] not null default '{}',
  social_links jsonb not null default '[]'::jsonb,
  theme jsonb not null default '{}'::jsonb,
  audio jsonb not null default '{}'::jsonb,
  effects jsonb not null default '{}'::jsonb,
  views_count bigint not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.profile_analytics (
  id uuid primary key default gen_random_uuid(),
  profile_username text not null,
  referrer text,
  user_agent text not null,
  duration_seconds integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.profile_settings enable row level security;
alter table public.profile_analytics enable row level security;

create policy "Users can read own settings"
on public.profile_settings for select
using (auth.uid() = user_id);

create policy "Users can insert own settings"
on public.profile_settings for insert
with check (auth.uid() = user_id);

create policy "Users can update own settings"
on public.profile_settings for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Public can read profile settings by username"
on public.profile_settings for select
to anon, authenticated
using (true);

create policy "Service role writes analytics"
on public.profile_analytics for insert
to service_role
with check (true);

create policy "Users can read analytics for own profile"
on public.profile_analytics for select
to authenticated
using (
  exists (
    select 1
    from public.profile_settings p
    where p.username = profile_username
      and p.user_id = auth.uid()
  )
);

create or replace function public.touch_profile_settings()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_touch_profile_settings on public.profile_settings;
create trigger trg_touch_profile_settings
before update on public.profile_settings
for each row execute function public.touch_profile_settings();
