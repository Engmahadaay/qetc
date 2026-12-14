import { Link } from 'react-router-dom'

export function AboutPage() {
  return (
    <div className="container-page py-14">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          About QETC Student Service
        </h1>
        <p className="mt-4 text-base text-slate-600">
          QETC Student Service is a student recruitment and application
          management platform built to make applying to universities simple,
          secure, and fast. Students can apply online, upload documents, and
          track their application status from one dashboard.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-6">
          <div className="text-sm font-bold text-brand-700">Mission</div>
          <div className="mt-2 text-lg font-extrabold text-slate-900">
            Make education access easier
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Reduce friction in the application process and help students submit
            complete, high-quality applications with confidence.
          </p>
        </div>
        <div className="card p-6">
          <div className="text-sm font-bold text-brand-700">Vision</div>
          <div className="mt-2 text-lg font-extrabold text-slate-900">
            A trusted digital pathway
          </div>
          <p className="mt-2 text-sm text-slate-600">
            A region-wide platform where students and universities connect
            through a transparent and efficient admissions experience.
          </p>
        </div>
        <div className="card p-6">
          <div className="text-sm font-bold text-brand-700">Why choose us</div>
          <div className="mt-2 text-lg font-extrabold text-slate-900">
            Fast, secure, simple
          </div>
          <p className="mt-2 text-sm text-slate-600">
            Mobile-first design, clear steps, and secure authentication — built
            for real students and real deadlines.
          </p>
        </div>
      </div>

      <div className="mt-10 card overflow-hidden">
        <div className="grid gap-8 p-8 md:grid-cols-2 md:p-10">
          <div>
            <div className="text-sm font-bold text-slate-900">
              Optional team section
            </div>
            <p className="mt-2 text-sm text-slate-600">
              This platform supports admins and universities through a separate,
              secure admin panel (not included on this public site).
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link to="/apply" className="btn-primary">
              Apply Now
            </Link>
            <Link to="/programs" className="btn-secondary">
              Explore Programs
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

