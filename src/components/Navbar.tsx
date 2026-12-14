import { useMemo, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { Logo } from './Logo'

const linkBase =
  'rounded-lg px-3 py-2 text-sm font-semibold transition hover:bg-slate-100'

function NavItem({
  to,
  label,
  onClick,
}: {
  to: string
  label: string
  onClick?: () => void
}) {
  return (
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) =>
        `${linkBase} ${isActive ? 'text-brand-700' : 'text-slate-700'}`
      }
    >
      {label}
    </NavLink>
  )
}

export function Navbar() {
  const { user, signOut } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const menu = useMemo(
    () => [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About' },
      { to: '/programs', label: 'Programs' },
      { to: '/universities', label: 'Universities' },
      { to: '/contact', label: 'Contact' },
    ],
    [],
  )

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/80 backdrop-blur">
      <div className="container-page">
        <div className="flex h-16 items-center justify-between gap-3">
          <Logo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            {menu.map((m) => (
              <NavItem key={m.to} to={m.to} label={m.label} />
            ))}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            {user ? (
              <>
                <Link to="/dashboard" className="btn-ghost">
                  Dashboard
                </Link>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => void signOut()}
                >
                  Sign out
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-ghost">
                Login
              </Link>
            )}

            <Link to="/apply" className="btn-primary">
              Apply Now
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl hover:bg-slate-100 lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M4 7h16v2H4V7Zm0 8h16v2H4v-2Zm0-4h16v2H4v-2Z"
              />
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-slate-200/60 bg-white lg:hidden">
          <div className="container-page py-3">
            <div className="flex flex-col gap-1">
              {menu.map((m) => (
                <NavItem
                  key={m.to}
                  to={m.to}
                  label={m.label}
                  onClick={() => setMobileOpen(false)}
                />
              ))}
              <div className="my-2 h-px bg-slate-200/60" />

              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    className="btn-secondary w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    type="button"
                    className="btn-secondary w-full"
                    onClick={() => void signOut()}
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="btn-secondary w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
              )}
              <Link
                to="/apply"
                className="btn-primary w-full"
                onClick={() => setMobileOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}

