-- Atomic QETC application submission for the unified Supabase schema.
-- Requires public.profiles, public.programs, public.universities,
-- public.applications, public.application_documents, and the documents bucket.

begin;

-- Add a database-level duplicate guard when historical data permits it. If
-- duplicate rows already exist, the RPC advisory lock still prevents new ones.
do $$
begin
  if not exists (
    select 1
    from public.applications
    group by student_id, program_id
    having count(*) > 1
  ) then
    execute 'create unique index if not exists applications_one_per_student_program_uidx '
      || 'on public.applications (student_id, program_id)';
  else
    raise notice 'Existing duplicate applications found; submit_application() will reuse the latest row.';
  end if;
end;
$$;

create or replace function public.submit_application(
  p_university_id text,
  p_program_id text,
  p_personal_info jsonb,
  p_documents jsonb default '[]'::jsonb
)
returns public.applications
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_student_id uuid := auth.uid();
  v_program_university_id text;
  v_application public.applications;
  v_existing_application_id uuid;
  v_document jsonb;
  v_storage_path text;
  v_file_name text;
begin
  if v_student_id is null then
    raise exception 'Sign in before submitting an application.' using errcode = '28000';
  end if;

  if not exists (
    select 1 from public.profiles p where p.id = v_student_id and p.is_active
  ) then
    raise exception 'Your account is inactive or has no profile.' using errcode = '42501';
  end if;

  if jsonb_typeof(p_personal_info) is distinct from 'object'
     or nullif(btrim(p_personal_info ->> 'fullName'), '') is null
     or coalesce(p_personal_info ->> 'email', '') !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' then
    raise exception 'Enter your full name and a valid email address.' using errcode = '22023';
  end if;

  if jsonb_typeof(p_documents) is distinct from 'array' then
    raise exception 'Application documents must be provided as a list.' using errcode = '22023';
  end if;

  select p.university_id into v_program_university_id
  from public.programs p where p.id = p_program_id;
  if v_program_university_id is null or v_program_university_id <> p_university_id then
    raise exception 'Choose a program that belongs to the selected university.' using errcode = '22023';
  end if;

  -- Serialize parallel submits for the same student/program pair.
  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(v_student_id::text || ':' || p_program_id, 0)
  );

  select * into v_application from public.applications a
  where a.student_id = v_student_id and a.program_id = p_program_id
  order by a.submitted_at desc
  limit 1;
  v_existing_application_id := v_application.id;
  if v_application.status in ('accepted', 'rejected') then
    raise exception 'This application has already been reviewed.' using errcode = '23505';
  end if;

  for v_document in select value from jsonb_array_elements(p_documents)
  loop
    v_storage_path := v_document ->> 'storage_path';
    v_file_name := v_document ->> 'file_name';
    if nullif(v_storage_path, '') is null
       or nullif(btrim(v_file_name), '') is null
       or split_part(v_storage_path, '/', 1) <> v_student_id::text
       or not exists (
         select 1 from storage.objects o
         where o.bucket_id = 'documents' and o.name = v_storage_path
       ) then
      raise exception 'A document is missing or was not uploaded to your account.' using errcode = '22023';
    end if;
  end loop;

  if v_existing_application_id is null then
    begin
      insert into public.applications (
        student_id, program_id, university_id, status, personal_info
      ) values (
        v_student_id, p_program_id, p_university_id, 'pending', p_personal_info
      ) returning * into v_application;
    exception when unique_violation then
      select * into v_application from public.applications a
      where a.student_id = v_student_id and a.program_id = p_program_id
      order by a.submitted_at desc
      limit 1;
      if v_application.id is null then raise; end if;
    end;
  else
    update public.applications a
    set personal_info = p_personal_info
    where a.id = v_existing_application_id
    returning * into v_application;
  end if;

  if v_application.status in ('accepted', 'rejected') then
    raise exception 'This application has already been reviewed.' using errcode = '23505';
  end if;

  for v_document in select value from jsonb_array_elements(p_documents)
  loop
    update public.application_documents d
    set application_id = v_application.id,
        file_name = v_document ->> 'file_name',
        mime_type = nullif(v_document ->> 'mime_type', '')
    where d.storage_path = v_document ->> 'storage_path';
    if not found then
      insert into public.application_documents (
        application_id, storage_path, file_name, mime_type
      ) values (
        v_application.id,
        v_document ->> 'storage_path',
        v_document ->> 'file_name',
        nullif(v_document ->> 'mime_type', '')
      );
    end if;
  end loop;

  return v_application;
end;
$$;

alter function public.submit_application(text, text, jsonb, jsonb) owner to postgres;
revoke all on function public.submit_application(text, text, jsonb, jsonb) from public, anon;
grant execute on function public.submit_application(text, text, jsonb, jsonb) to authenticated;

-- The website calls the RPC for inserts; keep direct client inserts disabled.
revoke insert on public.applications, public.application_documents from anon, authenticated;
grant select, update, delete on public.applications, public.application_documents to authenticated;

insert into storage.buckets (id, name, public)
values ('documents', 'documents', false)
on conflict (id) do update set public = false;

drop policy if exists "documents_admin_read" on storage.objects;
drop policy if exists "documents_owner_read" on storage.objects;
drop policy if exists "documents_admin_write" on storage.objects;
drop policy if exists "documents_student_upload" on storage.objects;
drop policy if exists "documents_admin_update" on storage.objects;
drop policy if exists "documents_admin_delete" on storage.objects;
drop policy if exists documents_student_upload on storage.objects;
create policy documents_student_upload on storage.objects for insert to authenticated
with check (
  bucket_id = 'documents'
  and (select auth.uid()) is not null
  and (storage.foldername(name))[1] = (select auth.uid())::text
);

drop policy if exists documents_admin_upload on storage.objects;
create policy documents_admin_upload on storage.objects for insert to authenticated
with check (bucket_id = 'documents' and (select public.is_admin()));

drop policy if exists documents_read_owner_admin on storage.objects;
create policy documents_read_owner_admin on storage.objects for select to authenticated
using (
  bucket_id = 'documents' and (
    (select public.is_admin())
    or (storage.foldername(name))[1] = (select auth.uid())::text
    or exists (
      select 1 from public.application_documents d
      join public.applications a on a.id = d.application_id
      where d.storage_path = name and a.student_id = (select auth.uid())
    )
  )
);

drop policy if exists documents_student_update_own_unlinked on storage.objects;
create policy documents_student_update_own_unlinked on storage.objects for update to authenticated
using (
  bucket_id = 'documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and not exists (
    select 1 from public.application_documents d where d.storage_path = name
  )
)
with check (
  bucket_id = 'documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and not exists (
    select 1 from public.application_documents d where d.storage_path = name
  )
);

drop policy if exists documents_student_delete_own_unlinked on storage.objects;
create policy documents_student_delete_own_unlinked on storage.objects for delete to authenticated
using (
  bucket_id = 'documents'
  and (storage.foldername(name))[1] = (select auth.uid())::text
  and not exists (
    select 1 from public.application_documents d where d.storage_path = name
  )
);

drop policy if exists documents_admin_update on storage.objects;
create policy documents_admin_update on storage.objects for update to authenticated
using (bucket_id = 'documents' and (select public.is_admin()))
with check (bucket_id = 'documents' and (select public.is_admin()));

drop policy if exists documents_admin_delete on storage.objects;
create policy documents_admin_delete on storage.objects for delete to authenticated
using (bucket_id = 'documents' and (select public.is_admin()));

commit;
