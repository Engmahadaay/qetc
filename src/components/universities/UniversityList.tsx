import type { MalaysianUniversity } from '../../types/malaysianUniversity'
import { UniversityCard } from './UniversityCard'

type Props = {
  universities: MalaysianUniversity[]
}

export function UniversityList({ universities }: Props) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
      {universities.map((u, index) => (
        <UniversityCard
          key={u.id}
          university={u}
          style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
        />
      ))}
    </div>
  )
}
