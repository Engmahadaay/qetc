import { useState } from 'react'
import type { MalaysianUniversity } from '../../types/malaysianUniversity'

type Props = {
  university: Pick<MalaysianUniversity, 'logoUrl' | 'logoInitials' | 'name'>
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizeClasses: Record<NonNullable<Props['size']>, string> = {
  sm: 'h-10 w-10 text-[10px]',
  md: 'h-12 w-12 text-xs',
  lg: 'h-16 w-16 text-sm',
}

export function UniversityLogo({ university, className = '', size = 'md' }: Props) {
  const [failed, setFailed] = useState(false)
  const showImage = Boolean(university.logoUrl) && !failed

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200/80 shadow-sm ${sizeClasses[size]} ${className}`}
    >
      {showImage ? (
        <img
          src={university.logoUrl!}
          alt={`${university.name} logo`}
          className="h-full w-full object-contain p-1.5"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-600 to-brand-800 px-1 text-center font-extrabold leading-tight text-white"
          role="img"
          aria-label={`${university.name} logo`}
        >
          {university.logoInitials}
        </div>
      )}
    </div>
  )
}
