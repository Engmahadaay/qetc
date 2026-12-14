import type { ReactNode } from 'react'
import type { ProgramCategory } from '../../types'

function IconWrap({ children, className = 'h-5 w-5' }: { children: ReactNode; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  )
}

export function CategoryIcon({ category, className }: { category: ProgramCategory; className?: string }) {
  const c = 'text-brand-600'
  switch (category) {
    case 'IT':
      return (
        <IconWrap className={className}>
          <rect x="3" y="4" width="18" height="12" rx="2" className={c} />
          <path d="M8 20h8M12 16v4" className={c} />
        </IconWrap>
      )
    case 'Business':
      return (
        <IconWrap className={className}>
          <path d="M4 20V10l8-4 8 4v10" className={c} />
          <path d="M9 20v-6h6v6" className={c} />
        </IconWrap>
      )
    case 'Medicine':
      return (
        <IconWrap className={className}>
          <path d="M12 4v16M8 8h8M6 12h12" className={c} />
        </IconWrap>
      )
    case 'Engineering':
      return (
        <IconWrap className={className}>
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.35 6.35a2 2 0 0 1-2.83 0L3 18" className={c} />
          <path d="M10.5 13.5 6 9" className={c} />
        </IconWrap>
      )
    case 'Education':
      return (
        <IconWrap className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" className={c} />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" className={c} />
        </IconWrap>
      )
    case 'Arts':
      return (
        <IconWrap className={className}>
          <circle cx="12" cy="12" r="3" className={c} />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2" className={c} />
        </IconWrap>
      )
    case 'Science':
      return (
        <IconWrap className={className}>
          <path d="M9 3h6l3 9-6 9-6-9 3-9z" className={c} />
          <path d="M9 3v18" className={c} />
        </IconWrap>
      )
    case 'Law':
      return (
        <IconWrap className={className}>
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" className={c} />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" className={c} />
          <path d="M8 7h8M8 11h6" className={c} />
        </IconWrap>
      )
    case 'Hospitality':
      return (
        <IconWrap className={className}>
          <path d="M3 10h18M5 10v10M19 10v10M7 20h10" className={c} />
          <path d="M7 10V6a5 5 0 0 1 10 0v4" className={c} />
        </IconWrap>
      )
    default:
      return (
        <IconWrap className={className}>
          <circle cx="12" cy="12" r="10" className={c} />
        </IconWrap>
      )
  }
}
