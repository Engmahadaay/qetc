-- QETC Student Service (public site) schema
-- Run in Supabase SQL editor. Adjust as needed for your admin panel.

-- Applications
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  created_at timestamptz not null default now(),
  status text not null default 'submitted',
  personal_info jsonb not null default '{}'::jsonb,
  university_id text not null,
  program_id text not null
);

-- Ensure new rows default to the active Supabase auth user.
alter table public.applications
  alter column user_id set default auth.uid();

-- Documents (optional)
create table if not exists public.application_documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references public.applications(id) on delete cascade,
  created_at timestamptz not null default now(),
  name text not null,
  url text
);

-- Contact form submissions
create table if not exists public.contact (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  message text not null
);

-- Universities (reference data for public dropdowns)
create table if not exists public.universities (
  id text primary key,
  name text not null,
  location text not null default '',
  logo_text text,
  description text not null default '',
  website_url text
);

-- Programs (reference data for public dropdowns)
create table if not exists public.programs (
  id text primary key,
  university_id text not null references public.universities(id) on delete cascade,
  name text not null,
  description text not null default '',
  duration text not null default '',
  category text not null default 'Business',
  degree_level text not null default 'Bachelor',
  full_description text,
  university_website text,
  apply_link text
);

-- RLS
alter table public.applications enable row level security;
alter table public.application_documents enable row level security;
alter table public.contact enable row level security;
alter table public.universities enable row level security;
alter table public.programs enable row level security;

-- Reset policies so they are idempotent and match current schema.
drop policy if exists "students read own applications" on public.applications;
drop policy if exists "students create applications" on public.applications;
drop policy if exists "students read own documents" on public.application_documents;
drop policy if exists "students add documents" on public.application_documents;
drop policy if exists "public insert contact" on public.contact;
drop policy if exists "public read universities" on public.universities;
drop policy if exists "public read programs" on public.programs;

-- Students can read their own applications
create policy "students read own applications"
on public.applications
for select
to authenticated
using (auth.uid()::text = user_id::text);

-- Students can create their own applications
create policy "students create applications"
on public.applications
for insert
to authenticated
with check (auth.uid()::text = user_id::text);

-- Students can read docs for their applications
create policy "students read own documents"
on public.application_documents
for select
to authenticated
using (
  exists (
    select 1
    from public.applications a
    where a.id = application_documents.application_id
      and a.user_id::text = auth.uid()::text
  )
);

-- Students can add docs to their applications
create policy "students add documents"
on public.application_documents
for insert
to authenticated
with check (
  exists (
    select 1
    from public.applications a
    where a.id = application_documents.application_id
      and a.user_id::text = auth.uid()::text
  )
);

-- Website visitors can submit contact form entries
create policy "public insert contact"
on public.contact
for insert
to anon, authenticated
with check (true);

-- Public read access for dropdown data
create policy "public read universities"
on public.universities
for select
to anon, authenticated
using (true);

create policy "public read programs"
on public.programs
for select
to anon, authenticated
using (true);

-- Storage bucket:
-- Create a public bucket named: documents
-- (or keep it private + generate signed URLs in your admin/API layer)

