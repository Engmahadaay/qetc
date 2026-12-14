import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { isSupabaseConfigured } from '../lib/supabaseClient'

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const next = useMemo(() => params.get('next') || '/dashboard', [params])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)

  return (
    <div className="container-page py-14">
      <div className="mx-auto max-w-md">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
          Login
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Sign in to apply and track your application status.
        </p>

        {!isSupabaseConfigured ? (
          <div className="mt-6 rounded-2xl bg-brand-50 p-4 text-sm text-slate-700 ring-1 ring-brand-200">
            <span className="font-bold">Demo mode:</span> Supabase env vars aren’t
            configured, so login will create a local demo user.
          </div>
        ) : null}

        <div className="mt-6 card p-6">
          <form
            className="space-y-4"
            onSubmit={async (e) => {
              e.preventDefault()
              setError(null)
              setBusy(true)
              try {
                const res = await signIn(email, password)
                if (res.error) setError(res.error)
                else navigate(next, { replace: true })
              } finally {
                setBusy(false)
              }
            }}
          >
            <div>
              <label className="label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="input mt-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="input mt-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error ? (
              <div className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700 ring-1 ring-red-200">
                {error}
              </div>
            ) : null}

            <button type="submit" className="btn-primary w-full" disabled={busy}>
              {busy ? 'Signing in…' : 'Login'}
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-slate-600">
            Don’t have an account?{' '}
            <Link className="font-bold text-brand-700" to={`/register?next=${encodeURIComponent(next)}`}>
              Register
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

