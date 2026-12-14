type Props = {
  value: string
  onChange: (value: string) => void
  resultCount: number
}

export function UniversityFilter({ value, onChange, resultCount }: Props) {
  return (
    <div className="card p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-xl">
          <label className="label" htmlFor="university-search">
            Search universities
          </label>
          <input
            id="university-search"
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search by name, location, or keyword…"
            className="input mt-2"
            autoComplete="off"
          />
        </div>
        <div className="text-sm text-slate-600">
          <span className="font-extrabold text-slate-900">{resultCount}</span> shown
        </div>
      </div>
    </div>
  )
}
