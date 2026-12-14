import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { ProgramWithUniversity } from '../../types'
import { CategoryIcon } from './categoryIcons'

type Props = {
  program: ProgramWithUniversity | null
  onClose: () => void
  applyHref: string
}

export function ProgramModal({ program, onClose, applyHref }: Props) {
  useEffect(() => {
    if (!program) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [program, onClose])

  if (!program) return null

  const site = program.universityWebsite

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-[2px] transition-opacity animate-fade-up"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[min(90vh,720px)] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-[0_24px_80px_rgba(2,6,23,0.2)] ring-1 ring-slate-200/80 animate-fade-up sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-3">
            {program.universityLogo ? (
              <img
                src={program.universityLogo}
                alt=""
                className="h-14 w-14 shrink-0 rounded-2xl bg-white object-contain p-1 ring-1 ring-slate-200"
              />
            ) : (
              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-800 text-sm font-extrabold text-white">
                {program.universityName.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <p className="text-xs font-bold text-brand-700">{program.universityName}</p>
              <h2 id="program-modal-title" className="mt-1 text-xl font-extrabold text-slate-900">
                {program.programName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-200/80">
            <CategoryIcon category={program.category} className="h-3.5 w-3.5" />
            {program.category}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-800 ring-1 ring-slate-200/80">
            {program.degreeLevel}
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 ring-1 ring-slate-200/80">
            {program.duration}
          </span>
        </div>

        <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600">
          <p>{program.fullDescription ?? program.description}</p>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {site ? (
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary w-full sm:w-auto"
            >
              University website
            </a>
          ) : null}
          <Link to={`/programs/${program.id}`} className="btn-secondary w-full sm:w-auto" onClick={onClose}>
            Full program page
          </Link>
          {/^https?:\/\//i.test(applyHref) ? (
            <a
              href={applyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:flex-1 sm:text-center"
              onClick={onClose}
            >
              Apply Now
            </a>
          ) : (
            <Link to={applyHref} className="btn-primary w-full sm:flex-1 sm:text-center" onClick={onClose}>
              Apply Now
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
