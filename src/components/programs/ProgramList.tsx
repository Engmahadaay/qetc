import type { ProgramWithUniversity } from '../../types'
import { ProgramCard } from './ProgramCard'

type Props = {
  programs: ProgramWithUniversity[]
  onViewDetails: (program: ProgramWithUniversity) => void
  bookmarkedIds: Set<string>
  onToggleBookmark: (programId: string) => void
  applyQuery: (program: ProgramWithUniversity) => string
}

export function ProgramList({
  programs,
  onViewDetails,
  bookmarkedIds,
  onToggleBookmark,
  applyQuery,
}: Props) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      {programs.map((p, i) => (
        <ProgramCard
          key={p.id}
          program={p}
          onViewDetails={() => onViewDetails(p)}
          applyHref={applyQuery(p)}
          isBookmarked={bookmarkedIds.has(p.id)}
          onToggleBookmark={() => onToggleBookmark(p.id)}
          style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}
        />
      ))}
    </div>
  )
}
