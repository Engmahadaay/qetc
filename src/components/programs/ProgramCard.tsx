import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { ProgramWithUniversity } from '../../types'
import { CategoryIcon } from './categoryIcons'

type Props = {
  program: ProgramWithUniversity
  onViewDetails: () => void
  applyHref: string
  isBookmarked: boolean
  onToggleBookmark: () => void
  style?: CSSProperties
}

export function ProgramCard({
  program,
  onViewDetails,
  applyHref,
  isBookmarked,
  onToggleBookmark,
  style,
}: Props) {
  return (
    <article
      className="group card-hover flex flex-col overflow-hidden p-6 animate-fade-up transition duration-300 hover:-translate-y-1"
      style={style}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <div className="relative shrink-0">
            {program.universityLogo ? (
              <img
                src={program.universityLogo}
                alt=""
                className="h-12 w-12 rounded-2xl bg-white object-contain p-1 ring-1 ring-slate-200/80 shadow-sm"
                loading="lazy"
              />
            ) : (
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-xs font-extrabold text-white shadow-soft">
                {program.universityName.slice(0, 2).toUpperCase()}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-extrabold leading-snug text-slate-900 transition group-hover:text-brand-800">
              {program.programName}
            </h2>
            <p className="mt-1 truncate text-sm font-semibold text-slate-600">{program.universityName}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onToggleBookmark()
          }}
          className="shrink-0 rounded-xl p-2 text-slate-400 ring-1 ring-transparent transition hover:bg-brand-50 hover:text-brand-700 hover:ring-brand-200"
          aria-label={isBookmarked ? 'Remove from saved' : 'Save program'}
          title={isBookmarked ? 'Saved' : 'Save'}
        >
          <svg
            className={`h-5 w-5 ${isBookmarked ? 'fill-brand-600 text-brand-600' : ''}`}
            viewBox="0 0 24 24"
            fill={isBookmarked ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M6 3h12a2 2 0 0 1 2 2v14l-8-4-8 4V5a2 2 0 0 1 2-2z" />
          </svg>
        </button>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-200/80">
          <CategoryIcon category={program.category} className="h-3.5 w-3.5 text-brand-700" />
          {program.category}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200/80">
          {program.degreeLevel}
        </span>
        <span className="text-xs font-semibold text-slate-500">{program.duration}</span>
      </div>

      <p className="mt-4 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{program.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        <button type="button" onClick={onViewDetails} className="btn-secondary flex-1 min-w-[8rem]">
          View Details
        </button>
        {/^https?:\/\//i.test(applyHref) ? (
          <a
            href={applyHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary flex-1 min-w-[8rem] text-center"
          >
            Apply Now
          </a>
        ) : (
          <Link to={applyHref} className="btn-primary flex-1 min-w-[8rem] text-center">
            Apply Now
          </Link>
        )}
      </div>
    </article>
  )
}
