import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.jpg'
import { categories, programs, universities } from '../data/catalog'

function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: React.ReactNode
}) {
  return (
    <div className="card-hover p-6">
      <div className="flex items-start gap-4">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
          {icon}
        </div>
        <div>
          <div className="text-base font-bold text-slate-900">{title}</div>
          <div className="mt-1 text-sm text-slate-600">{description}</div>
        </div>
      </div>
    </div>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="card p-6 text-center">
      <div className="text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </div>
      <div className="mt-1 text-sm font-semibold text-slate-600">{label}</div>
    </div>
  )
}

export function HomePage() {
  const uniPreview = universities.slice(0, 6)
  const programPreview = programs.slice(0, 6)

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-brand-200/60 blur-3xl" />
          <div className="absolute -bottom-36 right-[-10rem] h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
        </div>

        <div className="container-page py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-800 ring-1 ring-brand-200">
                Student Recruitment & Applications
                <span className="h-1 w-1 rounded-full bg-brand-600" />
                Fast • Secure • Simple
              </div>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
                Apply to Universities Easily
              </h1>
              <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
                A simple and fast student application system. Choose a program,
                upload documents, and track your status — all online.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link to="/apply" className="btn-primary">
                  Apply Now
                </Link>
                <Link to="/programs" className="btn-secondary">
                  Explore Programs
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                  <div className="text-sm font-bold text-slate-900">
                    Online application
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Finish in minutes
                  </div>
                </div>
                <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                  <div className="text-sm font-bold text-slate-900">
                    Status tracking
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Know what’s next
                  </div>
                </div>
                <div className="rounded-2xl bg-white/70 p-4 ring-1 ring-slate-200/70">
                  <div className="text-sm font-bold text-slate-900">
                    Document upload
                  </div>
                  <div className="mt-1 text-xs text-slate-600">
                    Secure storage
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="card overflow-hidden">
                <div className="relative">
                  <img
                    src={heroImg}
                    alt="Students celebrating graduation"
                    className="h-[340px] w-full object-cover sm:h-[420px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-slate-900/0 to-transparent" />
                </div>
                <div className="p-6">
                  <div className="text-sm font-bold text-slate-900">
                    Apply once. Track everything.
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Designed to help students submit clean applications with less
                    stress.
                  </div>
                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
                    <Link to="/apply" className="btn-primary">
                      Start Application
                    </Link>
                    <Link to="/universities" className="btn-ghost">
                      Browse Universities
                    </Link>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute -bottom-6 -left-6 hidden w-56 rounded-2xl bg-white p-4 shadow-soft ring-1 ring-slate-200/70 lg:block">
                <div className="text-xs font-bold text-slate-900">
                  Tip: keep documents ready
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  National ID, transcript, and recommendation letter.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Features built for students
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Everything you need to submit a strong application and stay
              informed.
            </p>
          </div>
          <Link to="/apply" className="btn-secondary hidden sm:inline-flex">
            Apply Now
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <FeatureCard
            title="Easy Online Application"
            description="Complete your application from any device."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 4h10V5H7v2Zm0 4h10V9H7v2Zm0 4h6v-2H7v2Z"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Track Application Status"
            description="Know what stage you’re in at a glance."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M11 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v5.4l3.6 2.1-1 1.7L10 13V7h2Z"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Upload Documents"
            description="Securely attach transcripts and files."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M19 15v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4h2v4h10v-4h2ZM11 3h2v8l2.5-2.5 1.4 1.4L12 15 6.1 9.9l1.4-1.4L11 11V3Z"
                />
              </svg>
            }
          />
          <FeatureCard
            title="Fast University Response"
            description="Universities review and respond efficiently."
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2ZM4 8l8 5 8-5v2l-8 5-8-5V8Z"
                />
              </svg>
            }
          />
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Universities
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Explore partner universities and find your best match.
            </p>
          </div>
          <Link to="/universities" className="btn-secondary">
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {uniPreview.map((u) => (
            <div key={u.id} className="card-hover p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
                    <span className="text-xs font-extrabold">{u.logoText}</span>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-slate-900">
                      {u.name}
                    </div>
                    <div className="text-sm text-slate-600">{u.location}</div>
                  </div>
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-sm text-slate-600">
                {u.description}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link to={`/universities/${u.id}`} className="btn-secondary">
                  View Details
                </Link>
                <Link to="/apply" className="text-sm font-bold text-brand-700">
                  Apply →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
              Top programs
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Filter by category and discover what you can apply for.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 5).map((c) => (
              <span
                key={c}
                className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {programPreview.map((p) => (
            <div key={p.id} className="card-hover p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-brand-700">
                    {p.category}
                  </div>
                  <div className="mt-1 text-base font-extrabold text-slate-900">
                    {p.name}
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    Duration: {p.duration}
                  </div>
                </div>
              </div>
              <p className="mt-4 line-clamp-3 text-sm text-slate-600">
                {p.description}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link to={`/programs/${p.id}`} className="btn-secondary">
                  View Details
                </Link>
                <Link
                  to={`/apply?program=${encodeURIComponent(p.id)}`}
                  className="btn-primary"
                >
                  Apply
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <Link to="/programs" className="btn-secondary">
            View All Programs
          </Link>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="card overflow-hidden">
          <div className="grid gap-8 p-8 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                How it works
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                A clear step-by-step process so you always know what to do next.
              </p>
              <div className="mt-6 space-y-4">
                {[
                  { n: 1, t: 'Create Account', d: 'Register or login to start.' },
                  { n: 2, t: 'Choose Program', d: 'Pick a university and program.' },
                  { n: 3, t: 'Submit Application', d: 'Fill details and upload documents.' },
                  { n: 4, t: 'Track Status', d: 'Follow updates from your dashboard.' },
                ].map((s) => (
                  <div key={s.n} className="flex items-start gap-4">
                    <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
                      {s.n}
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-900">
                        {s.t}
                      </div>
                      <div className="text-sm text-slate-600">{s.d}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3 md:grid-cols-1">
              <Stat value="12k+" label="Students supported" />
              <Stat value={`${universities.length}+`} label="Universities" />
              <Stat value="92%" label="Success rate" />
            </div>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="card overflow-hidden">
          <div className="grid items-center gap-8 p-8 md:grid-cols-2 md:p-10">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Start Your Application Today
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Ready to apply? It only takes a few steps to submit a complete
                application.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <Link to="/apply" className="btn-primary">
                Apply Now
              </Link>
              <Link to="/programs" className="btn-secondary">
                View Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

