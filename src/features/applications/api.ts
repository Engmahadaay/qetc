import type { Application, ApplicationStatus } from '../../types'
import { supabase } from '../../lib/supabaseClient'
import { createApplication, listApplicationsByUser } from './demoStore'

const STORAGE_BUCKET =
  (import.meta.env.VITE_SUPABASE_STORAGE_BUCKET as string | undefined) || 'documents'
const REQUEST_TIMEOUT_MS = 30_000

export async function listMyApplications(userId: string): Promise<Application[]> {
  if (!supabase) return listApplicationsByUser(userId)

  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('student_id', userId)
    .order('submitted_at', { ascending: false })

  if (error) {
    if (error.message.toLowerCase().includes('row-level security')) {
      throw new Error(
        'Could not load your applications. Check the Supabase RLS policies and try again.',
      )
    }
    throw new Error(error.message)
  }
  return (data ?? []).map(mapDbApplication)
}

export type NewApplicationInput = {
  userId: string
  personalInfo: Application['personalInfo']
  universityId: string
  programId: string
  files: File[]
}

async function withTimeout<T>(request: PromiseLike<T>, label: string): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined
  try {
    return await Promise.race([
      Promise.resolve(request),
      new Promise<never>((_, reject) => {
        timeoutId = setTimeout(
          () => reject(new Error(`${label} timed out. Check your connection and try again.`)),
          REQUEST_TIMEOUT_MS,
        )
      }),
    ])
  } finally {
    if (timeoutId) clearTimeout(timeoutId)
  }
}

export async function createNewApplication(input: NewApplicationInput): Promise<Application> {
  if (!input.userId) throw new Error('Sign in before submitting an application.')

  if (!supabase) {
    return createApplication({
      userId: input.userId,
      status: 'submitted',
      personalInfo: input.personalInfo,
      universityId: input.universityId,
      programId: input.programId,
      documents: input.files.map((file) => ({ id: crypto.randomUUID(), name: file.name })),
    })
  }

  const uploadedPaths: string[] = []
  const expectedPaths = input.files.map((file, index) => applicationStoragePath(input, file, index))
  let rpcOutcomeUnknown = false
  let rpcAttempted = false
  try {
    const existing = await findExistingApplication(input.userId, input.programId)
    const linkedPaths = new Set<string>()
    if (existing && ['accepted', 'rejected'].includes(String(existing.status))) {
      throw new Error('This application has already been reviewed.')
    }

    if (existing?.id) {
      const { data, error } = await withTimeout(
        supabase
          .from('application_documents')
          .select('storage_path')
          .eq('application_id', String(existing.id)),
        'Checking existing application documents',
      )
      if (error) throw new Error(error.message)
      for (const document of data ?? []) linkedPaths.add(document.storage_path)
    }

    const documents: { storage_path: string; file_name: string; mime_type: string | null }[] = []
    const storedPaths = new Set<string>()
    if (existing?.id && input.files.length) {
      const prefix = `${input.userId}/${input.programId}`
      const { data, error } = await withTimeout(
        supabase.storage.from(STORAGE_BUCKET).list(prefix),
        'Checking existing uploaded files',
      )
      if (error) throw new Error(`Could not check existing uploads: ${error.message}`)
      for (const file of data ?? []) storedPaths.add(`${prefix}/${file.name}`)
    }

    for (const [index, file] of input.files.entries()) {
      const storagePath = expectedPaths[index]
      const document = {
        storage_path: storagePath,
        file_name: file.name,
        mime_type: file.type || null,
      }
      if (linkedPaths.has(storagePath) && storedPaths.has(storagePath)) {
        documents.push(document)
        continue
      }
      // Track the path before upload so a timed-out upload is also cleaned up.
      if (!uploadedPaths.includes(storagePath)) uploadedPaths.push(storagePath)
      const { error } = await withTimeout(
        supabase.storage.from(STORAGE_BUCKET).upload(storagePath, file, { upsert: true }),
        `Uploading ${file.name}`,
      )
      if (error) throw new Error(`Could not upload ${file.name}: ${error.message}`)

      documents.push(document)
    }

    rpcAttempted = true
    rpcOutcomeUnknown = true
    const { data, error } = await withTimeout(
      supabase.rpc('submit_application', {
        p_university_id: input.universityId,
        p_program_id: input.programId,
        p_personal_info: input.personalInfo,
        p_documents: documents,
      }),
      'Saving your application',
    )
    rpcOutcomeUnknown = false

    if (error) throw new Error(error.message)
    const applicationRow = Array.isArray(data) ? data[0] : data
    if (!applicationRow || typeof applicationRow !== 'object') {
      throw new Error('The application was not confirmed by the server. Please try again.')
    }

    return mapDbApplication(applicationRow as Record<string, unknown>)
  } catch (error) {
    // A timed-out RPC may have committed successfully. Confirm both the form
    // data and document links before treating the request as successful.
    if (rpcAttempted && rpcOutcomeUnknown) {
      try {
        const existing = await findExistingApplication(input.userId, input.programId)
        if (
          existing &&
          await applicationIsComplete(
            existing,
            expectedPaths,
            input.personalInfo,
            input.universityId,
          )
        ) {
          return mapDbApplication(existing)
        }
      } catch (lookupError) {
        console.warn('Could not confirm application after submission', lookupError)
      }
    }

    if (uploadedPaths.length && !rpcOutcomeUnknown) await removeUnlinkedDocuments(uploadedPaths)
    throw error
  }
}

function applicationStoragePath(input: NewApplicationInput, file: File, index: number): string {
  const safeFileName = file.name.replace(/[\\/]/g, '_')
  return `${input.userId}/${input.programId}/${index}-${safeFileName}`
}

async function findExistingApplication(
  userId: string,
  programId: string,
): Promise<Record<string, unknown> | null> {
  if (!supabase) return null
  const { data, error } = await withTimeout(
    supabase
      .from('applications')
      .select('*')
      .eq('student_id', userId)
      .eq('program_id', programId)
      .order('submitted_at', { ascending: false })
      .limit(1)
      .maybeSingle(),
    'Checking for an existing application',
  )
  if (error) throw new Error(error.message)
  return data as Record<string, unknown> | null
}

async function applicationIsComplete(
  application: Record<string, unknown>,
  uploadedPaths: string[],
  personalInfo: Application['personalInfo'],
  universityId: string,
): Promise<boolean> {
  if (!supabase || !application.id) return false
  const savedInfo = application.personal_info as Application['personalInfo'] | null
  if (
    savedInfo?.fullName !== personalInfo.fullName ||
    savedInfo?.email !== personalInfo.email ||
    savedInfo?.phone !== personalInfo.phone ||
    savedInfo?.country !== personalInfo.country ||
    savedInfo?.city !== personalInfo.city ||
    String(application.university_id ?? '') !== universityId ||
    ['accepted', 'rejected'].includes(String(application.status))
  ) {
    return false
  }
  if (!uploadedPaths.length) return true

  const { data, error } = await withTimeout(
    supabase
      .from('application_documents')
      .select('storage_path')
      .eq('application_id', String(application.id)),
    'Confirming uploaded documents',
  )
  if (error) throw new Error(error.message)
  const savedPaths = new Set((data ?? []).map((document) => document.storage_path))
  return uploadedPaths.every((path) => savedPaths.has(path))
}

async function removeUnlinkedDocuments(paths: string[]): Promise<void> {
  if (!supabase || paths.length === 0) return
  try {
    const { error } = await withTimeout(
      supabase.storage.from(STORAGE_BUCKET).remove(paths),
      'Cleaning up uploaded documents',
    )
    if (error) console.warn('Application document cleanup failed', error)
  } catch (error) {
    console.warn('Application document cleanup failed', error)
  }
}

function mapDbApplication(row: Record<string, unknown>): Application {
  const status = (row.status as ApplicationStatus) ?? 'submitted'
  return {
    id: String(row.id ?? ''),
    userId: String(row.student_id ?? row.user_id ?? ''),
    createdAt: String(row.submitted_at ?? row.created_at ?? new Date().toISOString()),
    status,
    personalInfo: (row.personal_info ?? {}) as Application['personalInfo'],
    universityId: String(row.university_id ?? ''),
    programId: String(row.program_id ?? ''),
    documents: [],
  }
}
