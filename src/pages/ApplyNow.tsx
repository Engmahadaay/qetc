import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { programs, universities } from '../data/catalog'
import { getMalaysianUniversity } from '../data/malaysianUniversities'
import { createNewApplication } from '../features/applications/api'
import { supabase } from '../lib/supabaseClient'
import type { Program } from '../types'
import type { University } from '../types'

type StepId = 1 | 2 | 3 | 4 | 5

function Progress({ step }: { step: StepId }) {
  const pct = ((step - 1) / 4) * 100
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between text-xs font-bold text-slate-600">
        <span>Step {step} of 5</span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200/60">
        <div className="h-full bg-brand-600 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

export function ApplyNowPage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()

  const preUniversityId = params.get('university') || ''
  const preProgramId = params.get('program') || ''
  const interestSlug = params.get('interest') || ''
  const interestUni = interestSlug ? getMalaysianUniversity(interestSlug) : undefined

  const [step, setStep] = useState<StepId>(1)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successId, setSuccessId] = useState<string | null>(null)
  const submitLock = useRef(false)

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState(user?.email ?? '')
  const [phone, setPhone] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')

  const [universityId, setUniversityId] = useState(preUniversityId)
  const [programId, setProgramId] = useState(preProgramId)
  const [files, setFiles] = useState<File[]>([])
  const [universityOptions, setUniversityOptions] = useState<University[]>(universities)
  const [programOptions, setProgramOptions] = useState<Program[]>(programs)
  const [loadingUniversities, setLoadingUniversities] = useState(false)
  const [loadingPrograms, setLoadingPrograms] = useState(false)
  const [dataError, setDataError] = useState<string | null>(null)

  const availablePrograms = useMemo(() => {
    if (!universityId) return programOptions
    return programOptions.filter((p) => p.universityId === universityId)
  }, [universityId, programOptions])

  const selectedUni = universityId
    ? universityOptions.find((u) => u.id === universityId)
    : undefined
  const selectedProg = programId ? programOptions.find((p) => p.id === programId) : undefined

  const canNext = useMemo(() => {
    if (step === 1) return Boolean(fullName && email)
    if (step === 2) return Boolean(universityId)
    if (step === 3) return Boolean(programId)
    if (step === 4) return true
    return true
  }, [step, fullName, email, universityId, programId])

  useEffect(() => {
    let cancelled = false

    const CATEGORY_VALUES = new Set([
      'IT',
      'Business',
      'Medicine',
      'Engineering',
      'Education',
      'Arts',
      'Science',
      'Law',
      'Hospitality',
    ])
    const DEGREE_LEVEL_VALUES = new Set(['Diploma', 'Bachelor', 'Master', 'PhD'])

    async function loadReferenceData() {
      const client = supabase
      if (!client) return

      setDataError(null)
      setLoadingUniversities(true)
      setLoadingPrograms(true)

      const tryReadUniversities = async (table: 'universities' | 'university') =>
        client.from(table).select('*').order('name', { ascending: true })

      const tryReadPrograms = async (table: 'programs' | 'program') =>
        client.from(table).select('*').order('name', { ascending: true })

      const uniFirst = await tryReadUniversities('universities')
      const uniResult =
        uniFirst.error && uniFirst.error.code === 'PGRST205'
          ? await tryReadUniversities('university')
          : uniFirst

      const progFirst = await tryReadPrograms('programs')
      const progResult =
        progFirst.error && progFirst.error.code === 'PGRST205'
          ? await tryReadPrograms('program')
          : progFirst

      if (cancelled) return

      if (uniResult.error || !uniResult.data) {
        setDataError(`Universities load failed: ${uniResult.error?.message ?? 'Unknown error'}`)
      } else {
        const mappedUniversities: University[] = uniResult.data.map((row) => ({
          id: String(row.id ?? ''),
          name: String(row.name ?? ''),
          location: String(row.location ?? ''),
          logoText: String(
            (row.logo_text ?? row.logoText ?? String(row.name ?? 'U').charAt(0)).toString().toUpperCase(),
          ),
          description: String(row.description ?? row.short_description ?? ''),
          websiteUrl: row.website_url
            ? String(row.website_url)
            : row.websiteUrl
              ? String(row.websiteUrl)
              : undefined,
        }))
        const validUniversities = mappedUniversities.filter((u) => u.id && u.name)
        if (validUniversities.length) setUniversityOptions(validUniversities)
      }

      if (progResult.error || !progResult.data) {
        setDataError((prev) =>
          prev
            ? `${prev} | Programs load failed: ${progResult.error?.message ?? 'Unknown error'}`
            : `Programs load failed: ${progResult.error?.message ?? 'Unknown error'}`,
        )
      } else {
        const mappedPrograms: Program[] = progResult.data
          .map((row) => {
            const categoryRaw = String(row.category ?? row.program_category ?? '')
            const degreeRaw = String(row.degree_level ?? row.degreeLevel ?? '')
            return {
              id: String(row.id ?? ''),
              universityId: String(row.university_id ?? row.universityId ?? ''),
              name: String(row.name ?? ''),
              description: String(row.description ?? row.short_description ?? ''),
              duration: String(row.duration ?? ''),
              category: (CATEGORY_VALUES.has(categoryRaw) ? categoryRaw : 'Business') as Program['category'],
              degreeLevel: (DEGREE_LEVEL_VALUES.has(degreeRaw) ? degreeRaw : 'Bachelor') as Program['degreeLevel'],
              fullDescription: row.full_description
                ? String(row.full_description)
                : row.fullDescription
                  ? String(row.fullDescription)
                  : undefined,
              universityWebsite: row.university_website
                ? String(row.university_website)
                : row.universityWebsite
                  ? String(row.universityWebsite)
                  : undefined,
              applyLink: row.apply_link
                ? String(row.apply_link)
                : row.applyLink
                  ? String(row.applyLink)
                  : undefined,
            }
          })
          .filter((p) => p.id && p.name && p.universityId)
        if (mappedPrograms.length) setProgramOptions(mappedPrograms)
      }

      if (programId && !progResult.error && progResult.data) {
        const hasProgram = progResult.data.some((row) => String(row.id ?? '') === programId)
        if (!hasProgram) setProgramId('')
      }

      setLoadingUniversities(false)
      setLoadingPrograms(false)
    }

    void loadReferenceData()
    return () => {
      cancelled = true
    }
  }, [])

  async function handleSubmit() {
    if (submitLock.current || successId) return
    setError(null)

    if (!user) {
      const qs = new URLSearchParams()
      if (universityId) qs.set('university', universityId)
      if (programId) qs.set('program', programId)
      if (interestSlug) qs.set('interest', interestSlug)
      const next = encodeURIComponent(`/apply?${qs.toString()}`)
      navigate(`/login?next=${next}`)
      return
    }

    const normalizedName = fullName.trim()
    const normalizedEmail = email.trim()
    if (!normalizedName || !normalizedEmail || !universityId || !programId) {
      setError('Please complete all required fields.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Enter a valid email address.')
      return
    }

    if (!selectedUni || !selectedProg || selectedProg.universityId !== universityId) {
      setError('Choose a valid university and a program offered by that university.')
      return
    }

    submitLock.current = true
    setBusy(true)
    try {
      const app = await createNewApplication({
        userId: user.id,
        personalInfo: {
          fullName: normalizedName,
          email: normalizedEmail,
          phone: phone.trim(),
          country: country.trim(),
          city: city.trim(),
        },
        universityId,
        programId,
        files,
      })
      setSuccessId(app.id)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Submission failed.')
    } finally {
      setBusy(false)
      submitLock.current = false
    }
  }

  return (
    <div className="container-page py-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Apply Now
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Complete your application in a few steps. You can start now and submit when ready.
          </p>
        </div>
        <Link to="/programs" className="btn-secondary">
          Browse Programs
        </Link>
      </div>

      {!user ? (
        <div className="mt-6 rounded-2xl bg-brand-50 p-4 text-sm text-slate-700 ring-1 ring-brand-200">
          <span className="font-bold">Login required to submit:</span> you can fill the form now, but you’ll be asked to log in before final submission.
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <Link to="/login" className="btn-secondary">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Create account
            </Link>
          </div>
        </div>
      ) : null}

      <div className="mt-8 card p-6">
        <div className="text-sm font-extrabold text-slate-900">Application form</div>
        <Progress step={step} />

        {interestUni ? (
          <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200/70">
            <div className="font-extrabold text-slate-900">Preferred institution</div>
            <p className="mt-2">
              You opened this form from{' '}
              <span className="font-semibold text-slate-900">{interestUni.name}</span>. Our
              programme list uses partner entries—pick the closest match in the next steps, and you
              can include this institution in your uploaded documents if needed.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={interestUni.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Visit website
              </a>
              <Link to={`/universities/${interestUni.id}`} className="btn-secondary">
                University profile
              </Link>
            </div>
          </div>
        ) : null}

        <div className="mt-8">
          {step === 1 ? (
            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="label" htmlFor="fullName">
                  Full name <span className="text-red-600">*</span>
                </label>
                <input
                  id="fullName"
                  className="input mt-2"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  required
                />
              </div>
              <div>
                <label className="label" htmlFor="email">
                  Email <span className="text-red-600">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  className="input mt-2"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div>
                <label className="label" htmlFor="phone">
                  Phone
                </label>
                <input
                  id="phone"
                  className="input mt-2"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+252 ..."
                />
              </div>
              <div>
                <label className="label" htmlFor="country">
                  Country
                </label>
                <input
                  id="country"
                  className="input mt-2"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  placeholder="Country"
                />
              </div>
              <div>
                <label className="label" htmlFor="city">
                  City
                </label>
                <input
                  id="city"
                  className="input mt-2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                />
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <label className="label" htmlFor="university">
                Select university <span className="text-red-600">*</span>
              </label>
              <select
                id="university"
                className="input mt-2"
                value={universityId}
                disabled={loadingUniversities}
                onChange={(e) => {
                  const nextUni = e.target.value
                  setUniversityId(nextUni)
                  setProgramId('')
                  const firstProgram = programOptions.find((p) => p.universityId === nextUni)?.id
                  if (firstProgram) setProgramId(firstProgram)
                }}
              >
                <option value="">Choose…</option>
                {universityOptions.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} — {u.location}
                  </option>
                ))}
              </select>
              {dataError ? (
                <div className="mt-3 rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-700 ring-1 ring-amber-200">
                  {dataError}
                </div>
              ) : null}
              {selectedUni ? (
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200/70">
                  <div className="font-extrabold text-slate-900">{selectedUni.name}</div>
                  <div className="mt-1 text-slate-600">{selectedUni.description}</div>
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <label className="label" htmlFor="program">
                Select program <span className="text-red-600">*</span>
              </label>
              <select
                id="program"
                className="input mt-2"
                value={programId}
                disabled={loadingPrograms}
                onChange={(e) => setProgramId(e.target.value)}
              >
                <option value="">Choose…</option>
                {availablePrograms.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.category}) — {p.duration}
                  </option>
                ))}
              </select>
              {selectedProg ? (
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700 ring-1 ring-slate-200/70">
                  <div className="font-extrabold text-slate-900">{selectedProg.name}</div>
                  <div className="mt-1 text-slate-600">{selectedProg.description}</div>
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 4 ? (
            <div>
              <label className="label" htmlFor="docs">
                Upload documents (PDF, images)
              </label>
              <input
                id="docs"
                type="file"
                className="mt-2 block w-full text-sm"
                multiple
                onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
              />
              <div className="mt-3 text-sm text-slate-600">
                Recommended: National ID, transcript, recommendation letter.
              </div>
              {files.length ? (
                <div className="mt-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
                  <div className="text-sm font-extrabold text-slate-900">
                    Files selected
                  </div>
                  <ul className="mt-2 list-inside list-disc text-sm text-slate-700">
                    {files.map((f) => (
                      <li key={f.name}>
                        {f.name} <span className="text-slate-500">({Math.round(f.size / 1024)} KB)</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}

          {step === 5 ? (
            <div className="grid gap-6 lg:grid-cols-3">
              <div className="card p-6 lg:col-span-2">
                <div className="text-sm font-extrabold text-slate-900">Review</div>
                <div className="mt-4 space-y-3 text-sm text-slate-700">
                  <div>
                    <div className="text-xs font-bold text-slate-500">Full name</div>
                    <div className="font-semibold text-slate-900">{fullName || '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">Email</div>
                    <div className="font-semibold text-slate-900">{email || '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">University</div>
                    <div className="font-semibold text-slate-900">{selectedUni?.name ?? '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">Program</div>
                    <div className="font-semibold text-slate-900">{selectedProg?.name ?? '—'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-500">Documents</div>
                    <div className="font-semibold text-slate-900">
                      {files.length ? `${files.length} file(s)` : 'None'}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <div className="text-sm font-extrabold text-slate-900">Submit</div>
                <p className="mt-2 text-sm text-slate-600">
                  When you submit, your application is sent to the university for review.
                </p>

                {error ? (
                  <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700 ring-1 ring-red-200">
                    {error}
                  </div>
                ) : null}

                {successId ? (
                  <div className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800 ring-1 ring-emerald-200">
                    <div>Application Submitted Successfully!</div>
                    <div className="mt-1 text-xs font-medium">Application ID: {successId}</div>
                  </div>
                ) : null}

                <button
                  type="button"
                  className="btn-primary mt-5 w-full"
                  onClick={() => void handleSubmit()}
                  disabled={busy || Boolean(successId)}
                >
                  {busy ? 'Submitting…' : successId ? 'Submitted' : user ? 'Submit Application' : 'Login to submit'}
                </button>

                <div className="mt-3 text-xs text-slate-500">
                  You can track status in your dashboard.
                </div>
              </div>
            </div>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as StepId) : s))}
            disabled={step === 1 || busy}
          >
            Back
          </button>

          <div className="flex flex-col gap-3 sm:flex-row">
            {step < 5 ? (
              <button
                type="button"
                className="btn-primary"
                onClick={() => setStep((s) => (s < 5 ? ((s + 1) as StepId) : s))}
                disabled={!canNext || busy}
              >
                Next
              </button>
            ) : (
              <Link to="/dashboard" className="btn-secondary">
                Go to Dashboard
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

