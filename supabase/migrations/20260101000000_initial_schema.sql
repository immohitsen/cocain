-- ==============================================================================
-- 000000_initial_schema.sql
-- Core Schema: Profiles, Portfolios, Page Views, Triggers, Constraints & Indexes
-- ==============================================================================

-- Enable UUID extension if not already present
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------------------------
-- 1. Helper Functions
-- ------------------------------------------------------------------------------

-- Generic updated_at timestamp refresher
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

-- ------------------------------------------------------------------------------
-- 2. Profiles Table (Linked to Supabase auth.users)
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Trigger for profiles updated_at
drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Trigger to auto-create profile row on auth.users signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    coalesce(new.raw_user_meta_data->>'avatar_url', new.raw_user_meta_data->>'picture', '')
  )
  on conflict (id) do update set
    email = excluded.email,
    full_name = case when public.profiles.full_name is null or public.profiles.full_name = '' then excluded.full_name else public.profiles.full_name end,
    avatar_url = case when public.profiles.avatar_url is null or public.profiles.avatar_url = '' then excluded.avatar_url else public.profiles.avatar_url end,
    updated_at = now();
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ------------------------------------------------------------------------------
-- 3. Portfolios Table
-- ------------------------------------------------------------------------------
create table if not exists public.portfolios (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  slug text not null,
  data jsonb not null default '{}'::jsonb,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Unique constraint on slug
  constraint portfolios_slug_unique unique (slug),

  -- Slugs must be 3-30 chars, lowercase alphanumeric with single hyphens
  constraint portfolios_slug_format_check check (
    length(slug) >= 3 and
    length(slug) <= 30 and
    slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
  ),

  -- Reject reserved app slugs
  constraint portfolios_slug_not_reserved check (
    slug not in (
      'about', 'admin', 'api', 'app', 'auth', 'blog', 'dashboard', 'docs',
      'editor', 'explore', 'faq', 'folio', 'help', 'home', 'login', 'logout',
      'new', 'pricing', 'privacy', 'profile', 'register', 'settings', 'signin',
      'signout', 'signup', 'status', 'support', 'terms', 'templates', 'user',
      'users', 'verify', '_next', 'static', 'favicon.ico', 'robots.txt', 'sitemap.xml'
    )
  )
);

-- Trigger for portfolios updated_at
drop trigger if exists set_portfolios_updated_at on public.portfolios;
create trigger set_portfolios_updated_at
  before update on public.portfolios
  for each row execute function public.handle_updated_at();

-- Indexes for efficient queries
create index if not exists portfolios_user_id_idx on public.portfolios(user_id);
create index if not exists portfolios_slug_idx on public.portfolios(slug);
create index if not exists portfolios_published_idx on public.portfolios(published);

-- ------------------------------------------------------------------------------
-- 4. Page Views Analytics Table
-- ------------------------------------------------------------------------------
create table if not exists public.page_views (
  id uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references public.portfolios(id) on delete cascade,
  country text,
  referrer text,
  created_at timestamptz not null default now()
);

-- Index for analytics querying
create index if not exists page_views_portfolio_created_at_idx 
  on public.page_views(portfolio_id, created_at desc);
