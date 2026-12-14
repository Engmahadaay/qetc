import { useState } from 'react'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

export function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="container-page py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Contact
        </h1>
        <p className="mt-3 text-sm text-slate-600">
          Have a question about applications or programs? Send us a message.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <form
            onSubmit={async (e) => {
              e.preventDefault()
              setSubmitted(false)
              setError(null)

              if (!isSupabaseConfigured || !supabase) {
                setError('Supabase is not configured.')
                return
              }

              setSubmitting(true)
              try {
                const { error: insertError } = await supabase.from('contact').insert({
                  name,
                  email,
                  message,
                })

                if (insertError) throw new Error(insertError.message)

                setSubmitted(true)
                setName('')
                setEmail('')
                setMessage('')
              } catch (submitError) {
                setError(
                  submitError instanceof Error
                    ? submitError.message
                    : 'Failed to send message.',
                )
              } finally {
                setSubmitting(false)
              }
            }}
            className="space-y-4"
          >
            <div>
              <label className="label" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                className="input mt-2"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                required
              />
            </div>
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
              <label className="label" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className="input mt-2 min-h-32"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="How can we help?"
                required
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <button type="submit" className="btn-primary" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send message'}
              </button>
              {error ? (
                <div className="text-sm font-semibold text-red-700">{error}</div>
              ) : null}
              {submitted ? (
                <div className="text-sm font-semibold text-brand-700">
                  Message sent. We’ll reply soon.
                </div>
              ) : null}
            </div>
          </form>
        </div>

        <div className="card p-6">
          <div className="text-sm font-extrabold text-slate-900">Contact info</div>
          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div>
              <div className="text-xs font-bold text-slate-500">Email</div>
              support@warsame.example
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Phone</div>
              +252 61 000 0000
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">Office</div>
              Mogadishu • Nairobi • Online
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200/70">
            <div className="text-xs font-bold text-slate-700">Map (optional)</div>
            <div className="mt-2 text-xs text-slate-600">
              Embed a map here later (Google Maps / OpenStreetMap).
            </div>
            <div className="mt-3 h-28 rounded-xl bg-gradient-to-br from-brand-100 to-white ring-1 ring-slate-200/70" />
          </div>
        </div>
      </div>
    </div>
  )
}

