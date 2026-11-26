-- ==============================================================================
-- 000002_storage_setup.sql
-- Storage Buckets Configuration & Access Policies
-- ==============================================================================

-- 1. Create Buckets
-- Public bucket for profile avatars and portfolio project screenshots
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'portfolio-media',
  'portfolio-media',
  true,
  5242880, -- 5 MB limit
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Private bucket for uploaded resumes (PDF / DOCX)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'resumes',
  'resumes',
  false,
  5242880, -- 5 MB limit
  array[
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ]
)
on conflict (id) do nothing;

-- 2. Storage Policies for portfolio-media (Public Read, Owner Manage)
create policy "Public can view portfolio media"
  on storage.objects for select
  using (bucket_id = 'portfolio-media');

create policy "Authenticated users can upload portfolio media"
  on storage.objects for insert
  with check (
    bucket_id = 'portfolio-media'
    and auth.role() = 'authenticated'
  );

create policy "Users can update own portfolio media"
  on storage.objects for update
  using (
    bucket_id = 'portfolio-media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Users can delete own portfolio media"
  on storage.objects for delete
  using (
    bucket_id = 'portfolio-media'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

-- 3. Storage Policies for resumes (Private, Authenticated / Temp access)
create policy "Users can upload their own resume"
  on storage.objects for insert
  with check (
    bucket_id = 'resumes'
    and (auth.role() = 'authenticated' or auth.role() = 'anon')
  );

create policy "Users can view their own uploaded resume"
  on storage.objects for select
  using (
    bucket_id = 'resumes'
    and (auth.uid()::text = (storage.foldername(name))[1] or auth.role() = 'service_role')
  );

create policy "Users can delete their own uploaded resume"
  on storage.objects for delete
  using (
    bucket_id = 'resumes'
    and (auth.uid()::text = (storage.foldername(name))[1] or auth.role() = 'service_role')
  );
