import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { UniversityList } from '../components/universities/UniversityList'
import { UniversityFilter } from '../components/universities/UniversityFilter'
import {
  filterMalaysianUniversitiesByName,
  malaysianUniversities,
} from '../data/malaysianUniversities'

export function UniversitiesPage() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () => filterMalaysianUniversitiesByName(malaysianUniversities, query),
    [query],
  )

  return (
    <div className="container-page py-14">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl animate-fade-up">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Universities in Malaysia
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Explore public universities, private universities, and foreign branch campuses. Each
            profile includes an official website link, a short overview, and a dedicated details
            page.
          </p>
        </div>
        <Link to="/apply" className="btn-primary shrink-0 animate-fade-up">
          Apply Now
        </Link>
      </div>

      <div className="mt-8 space-y-5">
        <UniversityFilter value={query} onChange={setQuery} resultCount={filtered.length} />

        {filtered.length ? (
          <UniversityList universities={filtered} />
        ) : (
          <div className="card p-8 text-center animate-fade-up">
            <div className="text-base font-extrabold text-slate-900">No matches</div>
            <p className="mt-2 text-sm text-slate-600">
              Try a different keyword, or clear the search to see all universities.
            </p>
            <button type="button" className="btn-secondary mt-5" onClick={() => setQuery('')}>
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
