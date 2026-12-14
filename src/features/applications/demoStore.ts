import type { Application, ApplicationStatus } from '../../types'

const KEY = 'ws_demo_applications_v1'

function safeParse(value: string | null): Application[] {
  if (!value) return []
  try {
    return JSON.parse(value) as Application[]
  } catch {
    return []
  }
}

function readAll(): Application[] {
  return safeParse(localStorage.getItem(KEY))
}

function writeAll(apps: Application[]) {
  localStorage.setItem(KEY, JSON.stringify(apps))
}

export function listApplicationsByUser(userId: string): Application[] {
  return readAll()
    .filter((a) => a.userId === userId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
}

export function createApplication(input: Omit<Application, 'id' | 'createdAt'>): Application {
  const app: Application = {
    ...input,
    id: `app_${crypto.randomUUID()}`,
    createdAt: new Date().toISOString(),
  }
  const all = readAll()
  writeAll([app, ...all])
  return app
}

export function updateApplicationStatus(
  applicationId: string,
  status: ApplicationStatus,
): Application | undefined {
  const all = readAll()
  const next = all.map((a) => (a.id === applicationId ? { ...a, status } : a))
  writeAll(next)
  return next.find((a) => a.id === applicationId)
}

