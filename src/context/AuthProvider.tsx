import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { supabase } from '../lib/supabaseClient'
import { AuthContext, type AuthContextValue, type AuthUser } from './authContext'

const DEMO_KEY = 'ws_demo_user_v1'
const ADMIN_ROLES = new Set(['admin', 'staff'])

function readDemoUser(): AuthUser | null {
  const raw = localStorage.getItem(DEMO_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw) as AuthUser
  } catch {
    return null
  }
}

function writeDemoUser(user: AuthUser | null) {
  if (!user) localStorage.removeItem(DEMO_KEY)
  else localStorage.setItem(DEMO_KEY, JSON.stringify(user))
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const mapRole = useCallback((value: unknown): AuthUser['role'] => {
    if (value === 'admin' || value === 'staff') return value
    return 'student'
  }, [])

  const readServerUser = useCallback(
    async (id: string, email: string): Promise<AuthUser> => {
      if (!supabase) {
        return { id, email, role: 'student', isActive: true }
      }

      let role: AuthUser['role'] = 'student'
      let isActive = true

      const { data: authData } = await supabase.auth.getUser()
      role = mapRole(authData.user?.app_metadata?.role)

      const { data: profileRow } = await supabase
        .from('profiles')
        .select('role, is_active')
        .eq('id', id)
        .maybeSingle()

      if (profileRow) {
        role = mapRole(profileRow.role)
        isActive = profileRow.is_active !== false
      }

      return { id, email, role, isActive }
    },
    [mapRole],
  )

  useEffect(() => {
    let alive = true

    async function init() {
      setIsLoading(true)
      try {
        if (!supabase) {
          if (alive) setUser(readDemoUser())
          return
        }

        const { data } = await supabase.auth.getSession()
        const sessionUser = data.session?.user
        if (alive) {
          setUser(
            sessionUser
              ? await readServerUser(sessionUser.id, sessionUser.email ?? '')
              : null,
          )
        }

        const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
          const u = session?.user
          setUser(u ? await readServerUser(u.id, u.email ?? '') : null)
        })

        return () => sub.subscription.unsubscribe()
      } finally {
        if (alive) setIsLoading(false)
      }
    }

    const cleanupPromise = init()
    return () => {
      alive = false
      void cleanupPromise.then((cleanup) => cleanup?.())
    }
  }, [])

  const signIn = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      if (!email || !password) return { error: 'Email and password are required.' }
      const role: AuthUser['role'] =
        email.includes('admin') ? 'admin' : email.includes('staff') ? 'staff' : 'student'
      const demoUser = { id: `demo_${crypto.randomUUID()}`, email, role, isActive: true }
      writeDemoUser(demoUser)
      setUser(demoUser)
      return {}
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: error.message }

    const { data } = await supabase.auth.getUser()
    if (!data.user) return { error: 'Unable to load your account.' }
    const resolvedUser = await readServerUser(data.user.id, data.user.email ?? email)
    setUser(resolvedUser)

    if (!resolvedUser.isActive) {
      await supabase.auth.signOut()
      setUser(null)
      return { error: 'Your account is deactivated. Please contact an administrator.' }
    }

    if (!ADMIN_ROLES.has(resolvedUser.role)) {
      return {}
    }

    return {}
  }, [readServerUser])

  const signUp = useCallback(async (email: string, password: string) => {
    if (!supabase) {
      if (!email || !password) return { error: 'Email and password are required.' }
      const demoUser = { id: `demo_${crypto.randomUUID()}`, email, role: 'student' as const, isActive: true }
      writeDemoUser(demoUser)
      setUser(demoUser)
      return {}
    }

    const { error } = await supabase.auth.signUp({ email, password })
    return error ? { error: error.message } : {}
  }, [])

  const signOut = useCallback(async () => {
    if (!supabase) {
      writeDemoUser(null)
      setUser(null)
      return
    }
    await supabase.auth.signOut()
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ user, isLoading, signIn, signUp, signOut }),
    [user, isLoading, signIn, signUp, signOut],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

