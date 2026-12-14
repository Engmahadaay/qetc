import { Link } from 'react-router-dom'

export function Logo({ className = '' }: { className?: string }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-white shadow-soft">
        <span className="text-sm font-extrabold tracking-tight">Q</span>
      </div>
      <div className="leading-tight">
        <div className="text-sm font-extrabold text-slate-900">QETC</div>
        <div className="text-xs font-semibold text-slate-500">Student Service</div>
      </div>
    </Link>
  )
}

