import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="text-lg font-extrabold text-slate-900">
              QETC Student Service
            </div>
            <p className="mt-2 max-w-md text-sm text-slate-600">
              A modern student recruitment and application management platform.
              Apply online, upload documents, and track your application status
              in one place.
            </p>
          </div>

          <div>
            <div className="text-sm font-bold text-slate-900">Quick links</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link className="text-slate-600 hover:text-brand-700" to="/about">
                  About
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-600 hover:text-brand-700"
                  to="/programs"
                >
                  Programs
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-600 hover:text-brand-700"
                  to="/universities"
                >
                  Universities
                </Link>
              </li>
              <li>
                <Link
                  className="text-slate-600 hover:text-brand-700"
                  to="/contact"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="text-sm font-bold text-slate-900">Contact</div>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>Email: support@warsame.example</li>
              <li>Phone: +252 61 000 0000</li>
              <li>Hours: Mon–Fri, 9am–5pm</li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              <a
                className="text-sm font-semibold text-slate-600 hover:text-brand-700"
                href="#"
              >
                Facebook
              </a>
              <a
                className="text-sm font-semibold text-slate-600 hover:text-brand-700"
                href="#"
              >
                X
              </a>
              <a
                className="text-sm font-semibold text-slate-600 hover:text-brand-700"
                href="#"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200/60 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} QETC Student Service. All rights reserved.</div>
          <div className="flex gap-4">
            <Link className="hover:text-brand-700" to="/apply">
              Apply Now
            </Link>
            <Link className="hover:text-brand-700" to="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

