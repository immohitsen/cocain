# Supabase Database & Migrations

This directory contains the database schema, RLS policies, and storage configurations for the Folio portfolio builder.

## Migrations Overview

- `migrations/20260101000000_initial_schema.sql`:
  - `profiles` table (linked to `auth.users(id)` with auto-create trigger on signup)
  - `portfolios` table (stores portfolio JSON document, published status, unique slug with regex and reserved-slug constraint)
  - `page_views` table (anonymous analytics for views per portfolio)
  - Indexes and `updated_at` trigger functions
- `migrations/20260101000001_rls_policies.sql`:
  - Row Level Security (RLS) on `profiles` (owner read/update)
  - RLS on `portfolios` (owner full access, public read on published portfolios)
  - RLS on `page_views` (public insert for published portfolios, owner read for analytics)
- `migrations/20260101000002_storage_setup.sql`:
  - `portfolio-media` bucket (public read, authenticated user upload)
  - `resumes` bucket (private storage for resume parsing)

## How to Apply

### Using Supabase CLI (Local Development)
```bash
# Start local Supabase instance
supabase start

# Apply all migrations
supabase db reset
```

### Linking to Remote Supabase Project
```bash
# Link to your Supabase project (find project ref in dashboard)
supabase link --project-ref <your-project-ref>

# Push migrations to remote database
supabase db push
```

### Manual Execution (Supabase Dashboard SQL Editor)
You can also copy and execute the files in sequence (`000000`, `000001`, `000002`) in the SQL Editor in your Supabase dashboard.
