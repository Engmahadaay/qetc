import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { getProgram, getUniversity } from '../data/catalog'
import { listMyApplications } from '../features/applications/api'
import type { Application, ApplicationStatus } from '../types'

const trackingSteps: ApplicationStatus[] = [
  'draft',
  'submitted',
  'under_review',
  'accepted',
]

function statusStepIndex(status: ApplicationStatus): number {
  if (status === 'rejected') return 2
  return Math.max(0, trackingSteps.indexOf(status))
}

function StatusBadge({ status }: { status: ApplicationStatus }) {
  const { label, className } = useMemo(() => {
    switch (status) {
      case 'draft':
        return { label: 'Draft', className: 'bg-slate-100 text-slate-700 ring-slate-200' }
      case 'submitted':
        return { label: 'Submitted', className: 'bg-brand-50 text-brand-800 ring-brand-200' }
      case 'under_review':
        return { label: 'Under review', className: 'bg-amber-50 text-amber-800 ring-amber-200' }
      case 'accepted':
        return { label: 'Accepted', className: 'bg-emerald-50 text-emerald-800 ring-emerald-200' }
      case 'rejected':
        return { label: 'Rejected', className: 'bg-red-50 text-red-800 ring-red-200' }
      default:
        return { label: status, className: 'bg-slate-100 text-slate-700 ring-slate-200' }
    }
  }, [status])

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ring-1 ${className}`}>
      {label}
    </span>
  )
}

function StatusPipeline({ status }: { status: ApplicationStatus }) {
  const current = statusStepIndex(status)
  const isRejected = status === 'rejected'
  const pct = isRejected ? 66 : (current / (trackingSteps.length - 1)) * 100

  return (
    <div className="mt-4">
      <div className="mb-2 h-2 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200/70">
        <div
          className={`h-full transition-all ${isRejected ? 'bg-red-500' : 'bg-brand-600'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold sm:grid-cols-4">
        {trackingSteps.map((step, idx) => {
          const done = idx <= current
          return (
            <div key={step} className="flex items-center gap-1">
              <span
                className={`inline-block h-2 w-2 rounded-full ${done ? (isRejected ? 'bg-red-500' : 'bg-brand-600') : 'bg-slate-300'}`}
              />
              <span className={done ? 'text-slate-800' : 'text-slate-400'}>
                {step.replace('_', ' ')}
              </span>
            </div>
          )
        })}
      </div>
      {isRejected ? (
        <div className="mt-2 text-xs font-semibold text-red-700">
          Application was rejected during review.
        </div>
      ) : null}
    </div>
  )
}

export function DashboardPage() {
  const { user } = useAuth()
  const [apps, setApps] = useState<Application[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState<'all' | ApplicationStatus>('all')

  useEffect(() => {
    let alive = true
    async function run() {
      if (!user) return
      setLoading(true)
      setError(null)
      try {
        const data = await listMyApplications(user.id)
        if (alive) setApps(data)
      } catch (e) {
        if (alive) setError(e instanceof Error ? e.message : 'Failed to load applications.')
      } finally {
        if (alive) setLoading(false)
      }
    }
    void run()
    return () => {
      alive = false
    }
  }, [user])

  const counts = useMemo(() => {
    return {
      total: apps.length,
      submitted: apps.filter((a) => a.status === 'submitted').length,
      underReview: apps.filter((a) => a.status === 'under_review').length,
      accepted: apps.filter((a) => a.status === 'accepted').length,
      rejected: apps.filter((a) => a.status === 'rejected').length,
    }
  }, [apps])

  const filteredApps = useMemo(() => {
    if (statusFilter === 'all') return apps
    return apps.filter((a) => a.status === statusFilter)
  }, [apps, statusFilter])

  return (
    <div className="container-page py-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dashboard
          </h1>
          <p className="mt-3 text-sm text-slate-600">
            Track your application status and submit new applications.
          </p>
        </div>
        <Link to="/apply" className="btn-primary">
          Apply Now
        </Link>
      </div>

      <div className="mt-8 card p-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
            <div className="text-xs font-bold text-slate-500">Total</div>
            <div className="mt-1 text-2xl font-extrabold text-slate-900">{counts.total}</div>
          </div>
          <div className="rounded-xl bg-brand-50 p-4 ring-1 ring-brand-200/70">
            <div className="text-xs font-bold text-brand-700">Submitted</div>
            <div className="mt-1 text-2xl font-extrabold text-brand-900">{counts.submitted}</div>
          </div>
          <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200/70">
            <div className="text-xs font-bold text-amber-700">Under review</div>
            <div className="mt-1 text-2xl font-extrabold text-amber-900">{counts.underReview}</div>
          </div>
          <div className="rounded-xl bg-emerald-50 p-4 ring-1 ring-emerald-200/70">
            <div className="text-xs font-bold text-emerald-700">Accepted</div>
            <div className="mt-1 text-2xl font-extrabold text-emerald-900">{counts.accepted}</div>
          </div>
          <div className="rounded-xl bg-red-50 p-4 ring-1 ring-red-200/70">
            <div className="text-xs font-bold text-red-700">Rejected</div>
            <div className="mt-1 text-2xl font-extrabold text-red-900">{counts.rejected}</div>
          </div>
        </div>

        <div className="text-sm font-extrabold text-slate-900">My applications</div>
        <div className="mt-3">
          <label htmlFor="statusFilter" className="label">
            Filter by status
          </label>
          <select
            id="statusFilter"
            className="input mt-2 max-w-xs"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ApplicationStatus)}
          >
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="submitted">Submitted</option>
            <option value="under_review">Under review</option>
            <option value="accepted">Accepted</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <div className="mt-4 space-y-3">
            <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
            <div className="h-14 animate-pulse rounded-xl bg-slate-100" />
          </div>
        ) : error ? (
          <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-700 ring-1 ring-red-200">
            {error}
          </div>
        ) : filteredApps.length === 0 ? (
          <div className="mt-4 rounded-xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200">
            No applications match this status filter.
          </div>
        ) : (
          <div className="mt-4 overflow-hidden rounded-2xl ring-1 ring-slate-200/70">
            <div className="divide-y divide-slate-200/70">
              {filteredApps.map((a) => {
                const uni = getUniversity(a.universityId)
                const prog = getProgram(a.programId)
                return (
                  <div key={a.id} className="p-4">
                    <div>
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="text-sm font-extrabold text-slate-900">
                          {prog?.name ?? 'Program'}{' '}
                          <span className="font-semibold text-slate-500">
                            • {uni?.name ?? 'University'}
                          </span>
                        </div>
                        <StatusBadge status={a.status} />
                      </div>
                      <div className="mt-1 text-xs text-slate-500">
                        Submitted: {new Date(a.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <StatusPipeline status={a.status} />
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

