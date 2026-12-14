import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { MalaysianUniversity } from '../../types/malaysianUniversity'
import { UniversityLogo } from './UniversityLogo'

type Props = {
  university: MalaysianUniversity
  style?: CSSProperties
}

export function UniversityCard({ university, style }: Props) {
  return (
    <article
      style={style}
      className="group animate-fade-up card flex h-full flex-col overflow-hidden transition duration-300 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_20px_55px_rgba(2,6,23,0.12)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={university.imageUrl}
          alt=""
          className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-slate-950/10 to-transparent" />
        <div className="absolute left-4 top-4">
          <UniversityLogo university={university} size="sm" className="shadow-md" />
        </div>
        <div className="absolute bottom-3 left-4 right-4">
          <div className="line-clamp-2 text-sm font-extrabold text-white drop-shadow">
            {university.name}
          </div>
          <div className="mt-0.5 text-xs font-semibold text-white/90">{university.location}</div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-800 ring-1 ring-brand-200/70">
            {university.kind}
          </span>
        </div>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
          {university.shortDescription}
        </p>

        <a
          href={university.websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-xs font-bold text-brand-700 underline-offset-4 hover:underline"
        >
          Official website
        </a>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link
            to={`/universities/${university.id}`}
            className="btn-primary flex-1 min-[420px]:flex-none"
          >
            View Details
          </Link>
          <Link
            to={`/apply?interest=${encodeURIComponent(university.id)}`}
            className="btn-secondary flex-1 min-[420px]:flex-none"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </article>
  )
}
