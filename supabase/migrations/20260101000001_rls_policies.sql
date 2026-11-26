-- ==============================================================================
-- 000001_rls_policies.sql
-- Row Level Security (RLS) Policies for profiles, portfolios, and page_views
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Profiles Table RLS
-- ------------------------------------------------------------------------------
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles
  for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles
  for update
  using (auth.uid() = id);

-- ------------------------------------------------------------------------------
-- 2. Portfolios Table RLS
-- ------------------------------------------------------------------------------
alter table public.portfolios enable row level security;

-- Users can view their own portfolios (published or draft)
create policy "Users can view own portfolios"
  on public.portfolios
  for select
  using (auth.uid() = user_id);

-- Anyone can view a published portfolio by slug / ID
create policy "Anyone can view published portfolios"
  on public.portfolios
  for select
  using (published = true);

-- Users can create a portfolio for their own user_id
create policy "Users can insert own portfolios"
  on public.portfolios
  for insert
  with check (auth.uid() = user_id);

-- Users can update their own portfolios
create policy "Users can update own portfolios"
  on public.portfolios
  for update
  using (auth.uid() = user_id);

-- Users can delete their own portfolios
create policy "Users can delete own portfolios"
  on public.portfolios
  for delete
  using (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 3. Page Views Table RLS
-- ------------------------------------------------------------------------------
alter table public.page_views enable row level security;

-- Anyone (anonymous public traffic) can record a page view on a published portfolio
create policy "Anyone can insert page views on published portfolios"
  on public.page_views
  for insert
  with check (
    exists (
      select 1 from public.portfolios
      where public.portfolios.id = page_views.portfolio_id
        and public.portfolios.published = true
    )
  );

-- Only the owner of the portfolio can view analytics / view counts
create policy "Owners can view page view analytics"
  on public.page_views
  for select
  using (
    exists (
      select 1 from public.portfolios
      where public.portfolios.id = page_views.portfolio_id
        and public.portfolios.user_id = auth.uid()
    )
  );
