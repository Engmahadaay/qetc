import { Link, useParams } from 'react-router-dom'
import { CategoryIcon } from '../components/programs/categoryIcons'
import { UniversityLogo } from '../components/universities/UniversityLogo'
import { getProgram } from '../data/catalog'
import { toProgramWithUniversity } from '../data/malaysianPrograms'
import { getMalaysianUniversity } from '../data/malaysianUniversities'
import { useProgramBookmarks } from '../hooks/useProgramBookmarks'
import type { ProgramWithUniversity } from '../types'

function applyHref(p: ProgramWithUniversity): string {
  if (p.applyLink && /^https?:\/\//i.test(p.applyLink)) return p.applyLink
  const qs = new URLSearchParams()
  qs.set('program', p.id)
  qs.set('university', p.universityId)
  return `/apply?${qs.toString()}`
}

export function ProgramDetailsPage() {
  const { programId } = useParams()
  const raw = programId ? getProgram(programId) : undefined
  const program = raw ? toProgramWithUniversity(raw) : undefined
  const malaysian = program ? getMalaysianUniversity(program.universityId) : undefined
  const { isBookmarked, toggle } = useProgramBookmarks()

  if (!program) {
    return (
      <div className="container-page py-14">
        <div className="card p-6 animate-fade-up">
          <div className="text-lg font-extrabold text-slate-900">Program not found</div>
          <p className="mt-2 text-sm text-slate-600">
            The programme you are looking for is not in our directory.
          </p>
          <div className="mt-4">
            <Link to="/programs" className="btn-secondary">
              Back to Programs
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const bookmarked = isBookmarked(program.id)
  const hrefApply = applyHref(program)
  const site = program.universityWebsite ?? malaysian?.websiteUrl

  return (
    <div className="container-page py-14">
      <div className="animate-fade-up">
        <Link to="/programs" className="text-sm font-bold text-brand-700 hover:underline">
          ← Back to Programs
        </Link>
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start gap-4">
            {malaysian ? (
              <UniversityLogo university={malaysian} size="lg" className="shadow-md transition hover:scale-105" />
            ) : program.universityLogo ? (
              <img
                src={program.universityLogo}
                alt=""
                className="h-16 w-16 rounded-2xl bg-white object-contain p-1 ring-1 ring-slate-200 shadow-sm"
              />
            ) : (
              <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-sm font-extrabold text-white shadow-soft">
                {program.universityName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-200/80">
                  <CategoryIcon category={program.category} className="h-3.5 w-3.5" />
                  {program.category}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800 ring-1 ring-slate-200/80">
                  {program.degreeLevel}
                </span>
                <span className="text-xs font-semibold text-slate-500">{program.duration}</span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {program.programName}
              </h1>
              <p className="mt-2 text-base font-semibold text-slate-700">{program.universityName}</p>
            </div>
            <button
              type="button"
              onClick={() => toggle(program.id)}
              className={`shrink-0 rounded-2xl px-4 py-2 text-sm font-bold ring-1 transition ${
                bookmarked
                  ? 'bg-brand-50 text-brand-800 ring-brand-200'
                  : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50'
              }`}
            >
              {bookmarked ? 'Saved' : 'Save'}
            </button>
          </div>

          <div className="mt-8 max-w-3xl space-y-4 text-sm leading-relaxed text-slate-600">
            <p>{program.fullDescription ?? program.description}</p>
            <p>
              Use the official university website for the latest entry requirements, intake dates, and fees.
            </p>
          </div>
        </div>

        <div className="w-full shrink-0 lg:w-80">
          <div className="card sticky top-6 space-y-4 p-6 transition hover:shadow-[0_16px_50px_rgba(2,6,23,0.08)]">
            <div className="text-sm font-extrabold text-slate-900">Quick actions</div>
            {site ? (
              <a
                href={site}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex w-full justify-center"
              >
                University website
              </a>
            ) : null}
            {/^https?:\/\//i.test(hrefApply) ? (
              <a
                href={hrefApply}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex w-full justify-center"
              >
                Apply Now
              </a>
            ) : (
              <Link to={hrefApply} className="btn-primary flex w-full justify-center">
                Apply Now
              </Link>
            )}
            {malaysian ? (
              <Link to={`/universities/${malaysian.id}`} className="btn-ghost flex w-full justify-center">
                View university profile
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="text-sm font-extrabold text-slate-900">Programme snapshot</div>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-bold text-slate-500">Duration</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{program.duration}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500">Level</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{program.degreeLevel}</dd>
            </div>
            <div>
              <dt className="text-xs font-bold text-slate-500">Field</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{program.category}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs font-bold text-slate-500">Institution</dt>
              <dd className="mt-1 text-sm font-semibold text-slate-900">{program.universityName}</dd>
            </div>
          </dl>
        </div>

        <div className="card p-6">
          <div className="text-sm font-extrabold text-slate-900">Why this listing</div>
          <p className="mt-3 text-sm text-slate-600">
            Descriptions summarise public information and typical programme outcomes. Always confirm details with the
            university before applying.
          </p>
        </div>
      </div>
    </div>
  )
}
