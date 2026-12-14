import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="container-page py-14">
      <div className="card p-8">
        <div className="text-2xl font-extrabold text-slate-900">Page not found</div>
        <p className="mt-2 text-sm text-slate-600">
          The page you’re trying to reach doesn’t exist.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn-primary">
            Go Home
          </Link>
          <Link to="/apply" className="btn-secondary">
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  )
}

