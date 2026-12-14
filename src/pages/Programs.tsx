import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FilterBar, type SortOption } from '../components/programs/FilterBar'
import { ProgramList } from '../components/programs/ProgramList'
import { ProgramModal } from '../components/programs/ProgramModal'
import { ProgramCard } from '../components/programs/ProgramCard'
import { categories, programs, universities } from '../data/catalog'
import {
  TRENDING_PROGRAM_IDS,
  TOP_PROGRAM_IDS,
  durationSortKey,
  toProgramWithUniversity,
} from '../data/malaysianPrograms'
import { useProgramBookmarks } from '../hooks/useProgramBookmarks'
import type { DegreeLevel, ProgramCategory, ProgramWithUniversity } from '../types'

function buildApplyHref(p: ProgramWithUniversity): string {
  if (p.applyLink && /^https?:\/\//i.test(p.applyLink)) return p.applyLink
  const qs = new URLSearchParams()
  qs.set('program', p.id)
  qs.set('university', p.universityId)
  return `/apply?${qs.toString()}`
}

function sortPrograms(list: ProgramWithUniversity[], sort: SortOption): ProgramWithUniversity[] {
  const copy = [...list]
  if (sort === 'az') {
    copy.sort((a, b) => a.programName.localeCompare(b.programName))
  } else if (sort === 'duration-asc') {
    copy.sort((a, b) => durationSortKey(a.duration) - durationSortKey(b.duration))
  } else {
    copy.sort((a, b) => durationSortKey(b.duration) - durationSortKey(a.duration))
  }
  return copy
}

const uniOptions = [...universities].sort((a, b) => a.name.localeCompare(b.name))

export function ProgramsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<ProgramCategory | 'All'>('All')
  const [degreeLevel, setDegreeLevel] = useState<DegreeLevel | 'All'>('All')
  const [universityId, setUniversityId] = useState<string | 'All'>('All')
  const [sort, setSort] = useState<SortOption>('az')
  const [modalProgram, setModalProgram] = useState<ProgramWithUniversity | null>(null)

  const { bookmarkedIds, toggle, isBookmarked } = useProgramBookmarks()
  const bookmarkSet = useMemo(() => new Set(bookmarkedIds), [bookmarkedIds])

  const allPrograms = useMemo(() => programs.map(toProgramWithUniversity), [])

  const filtered = useMemo(() => {
    let list = allPrograms
    const q = search.trim().toLowerCase()
    if (q) {
      list = list.filter(
        (p) =>
          p.programName.toLowerCase().includes(q) || p.universityName.toLowerCase().includes(q),
      )
    }
    if (category !== 'All') list = list.filter((p) => p.category === category)
    if (degreeLevel !== 'All') list = list.filter((p) => p.degreeLevel === degreeLevel)
    if (universityId !== 'All') list = list.filter((p) => p.universityId === universityId)
    return sortPrograms(list, sort)
  }, [allPrograms, search, category, degreeLevel, universityId, sort])

  const topPrograms = useMemo(() => {
    const set = new Set(TOP_PROGRAM_IDS)
    return allPrograms.filter((p) => set.has(p.id)).slice(0, 6)
  }, [allPrograms])

  const trendingPrograms = useMemo(() => {
    const set = new Set(TRENDING_PROGRAM_IDS)
    return allPrograms.filter((p) => set.has(p.id)).slice(0, 6)
  }, [allPrograms])

  return (
    <div className="container-page py-14">
      <div className="animate-fade-up flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Academic programs in Malaysia
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600">
            Explore diplomas, degrees, and postgraduate pathways across public and private universities.
            Save favourites, filter by field, and apply when you are ready.
          </p>
        </div>
        <Link to="/apply" className="btn-primary shrink-0">
          Apply Now
        </Link>
      </div>

      <div className="mt-10">
        <FilterBar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          degreeLevel={degreeLevel}
          onDegreeLevelChange={setDegreeLevel}
          universityId={universityId}
          onUniversityChange={setUniversityId}
          universities={uniOptions.map((u) => ({ id: u.id, name: u.name }))}
          categories={categories}
          sort={sort}
          onSortChange={setSort}
        />
      </div>

      {topPrograms.length ? (
        <section className="mt-12" aria-labelledby="top-programs-heading">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 id="top-programs-heading" className="text-xl font-extrabold text-slate-900">
                Top programs
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Curated highlights across computing, business, medicine, and engineering.
              </p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {topPrograms.map((p, i) => (
              <div key={p.id} className="relative">
                <span className="absolute -top-2 left-4 z-10 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-amber-900 ring-1 ring-amber-200">
                  Top pick
                </span>
                <ProgramCard
                  program={p}
                  onViewDetails={() => setModalProgram(p)}
                  applyHref={buildApplyHref(p)}
                  isBookmarked={isBookmarked(p.id)}
                  onToggleBookmark={() => toggle(p.id)}
                  style={{ animationDelay: `${i * 40}ms` }}
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {trendingPrograms.length ? (
        <section className="mt-14" aria-labelledby="trending-heading">
          <h2 id="trending-heading" className="text-xl font-extrabold text-slate-900">
            Trending now
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Programmes students are viewing most often this season.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {trendingPrograms.map((p, i) => (
              <div key={p.id} className="relative rounded-[1.35rem] bg-gradient-to-br from-brand-50/80 via-white to-white p-[1px] shadow-sm ring-1 ring-brand-100/80">
                <span className="absolute -top-2 right-4 z-10 rounded-full bg-brand-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white shadow-sm">
                  Trending
                </span>
                <div className="rounded-[1.25rem] bg-white/90">
                  <ProgramCard
                    program={p}
                    onViewDetails={() => setModalProgram(p)}
                    applyHref={buildApplyHref(p)}
                    isBookmarked={isBookmarked(p.id)}
                    onToggleBookmark={() => toggle(p.id)}
                    style={{ animationDelay: `${(i + 4) * 40}ms` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="mt-14" aria-labelledby="all-programs-heading">
        <h2 id="all-programs-heading" className="text-xl font-extrabold text-slate-900">
          All programs
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          {filtered.length} programme{filtered.length === 1 ? '' : 's'} match your filters.
        </p>

        <div className="mt-6">
          {filtered.length ? (
            <ProgramList
              programs={filtered}
              onViewDetails={setModalProgram}
              bookmarkedIds={bookmarkSet}
              onToggleBookmark={toggle}
              applyQuery={buildApplyHref}
            />
          ) : (
            <div className="card p-8 text-center text-sm text-slate-600">
              No programmes match your filters. Try clearing search or setting filters to “All”.
            </div>
          )}
        </div>
      </section>

      <ProgramModal
        program={modalProgram}
        onClose={() => setModalProgram(null)}
        applyHref={modalProgram ? buildApplyHref(modalProgram) : '/apply'}
      />
    </div>
  )
}
