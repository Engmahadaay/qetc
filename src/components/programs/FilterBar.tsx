import type { DegreeLevel, ProgramCategory } from '../../types'
import { CategoryIcon } from './categoryIcons'

export type SortOption = 'az' | 'duration-asc' | 'duration-desc'

type Props = {
  search: string
  onSearchChange: (v: string) => void
  category: ProgramCategory | 'All'
  onCategoryChange: (v: ProgramCategory | 'All') => void
  degreeLevel: DegreeLevel | 'All'
  onDegreeLevelChange: (v: DegreeLevel | 'All') => void
  universityId: string | 'All'
  onUniversityChange: (v: string | 'All') => void
  universities: { id: string; name: string }[]
  categories: ProgramCategory[]
  sort: SortOption
  onSortChange: (v: SortOption) => void
}

export function FilterBar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  degreeLevel,
  onDegreeLevelChange,
  universityId,
  onUniversityChange,
  universities,
  categories,
  sort,
  onSortChange,
}: Props) {
  return (
    <div className="card space-y-5 p-5 sm:p-6">
      <div>
        <label className="label" htmlFor="program-search">
          Search
        </label>
        <div className="relative mt-2">
          <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
              />
            </svg>
          </span>
          <input
            id="program-search"
            type="search"
            className="input pl-10"
            placeholder="Program name or university…"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            autoComplete="off"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <span className="label">Category</span>
          <select
            className="input mt-2"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value as ProgramCategory | 'All')}
            aria-label="Filter by category"
          >
            <option value="All">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {categories.slice(0, 6).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => onCategoryChange(category === c ? 'All' : c)}
                className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold ring-1 transition ${
                  category === c
                    ? 'bg-brand-600 text-white ring-brand-600'
                    : 'bg-slate-50 text-slate-700 ring-slate-200 hover:bg-slate-100'
                }`}
              >
                <CategoryIcon category={c} className="h-3 w-3" />
                {c}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="label" htmlFor="degree-filter">
            Degree level
          </label>
          <select
            id="degree-filter"
            className="input mt-2"
            value={degreeLevel}
            onChange={(e) => onDegreeLevelChange(e.target.value as DegreeLevel | 'All')}
          >
            <option value="All">All levels</option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelor">Bachelor</option>
            <option value="Master">Master</option>
            <option value="PhD">PhD</option>
          </select>
        </div>

        <div>
          <label className="label" htmlFor="uni-filter">
            University
          </label>
          <select
            id="uni-filter"
            className="input mt-2"
            value={universityId}
            onChange={(e) => onUniversityChange(e.target.value as string | 'All')}
          >
            <option value="All">All universities</option>
            {universities.map((u) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label" htmlFor="sort-programs">
            Sort
          </label>
          <select
            id="sort-programs"
            className="input mt-2"
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="az">Name A–Z</option>
            <option value="duration-asc">Duration (shortest first)</option>
            <option value="duration-desc">Duration (longest first)</option>
          </select>
        </div>
      </div>
    </div>
  )
}
