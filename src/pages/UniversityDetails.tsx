import { Link, useParams } from 'react-router-dom'
import { UniversityLogo } from '../components/universities/UniversityLogo'
import { getMalaysianUniversity } from '../data/malaysianUniversities'
import { getUniversity, programsForUniversity } from '../data/catalog'

export function UniversityDetailsPage() {
  const { universityId } = useParams()
  const malaysian = universityId ? getMalaysianUniversity(universityId) : undefined

  const catalogUniversity = !malaysian && universityId ? getUniversity(universityId) : undefined
  const uniPrograms =
    catalogUniversity ? programsForUniversity(catalogUniversity.id) : []

  if (malaysian) {
    return (
      <div className="container-page py-14">
        <div className="animate-fade-up">
          <Link to="/universities" className="text-sm font-bold text-brand-700 hover:underline">
            ← Back to Universities
          </Link>
        </div>

        <div className="mt-6 overflow-hidden rounded-3xl bg-slate-900 shadow-soft ring-1 ring-slate-200/60 animate-fade-up">
          <div className="relative aspect-[21/9] min-h-[220px] sm:min-h-[280px]">
            <img
              src={malaysian.imageUrl}
              alt={`Campus imagery for ${malaysian.name}`}
              className="h-full w-full object-cover opacity-95"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/45 to-slate-950/15" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-start gap-4">
                  <UniversityLogo university={malaysian} size="lg" className="shadow-lg" />
                  <div>
                    <div className="text-xs font-bold text-white/80">{malaysian.kind}</div>
                    <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
                      {malaysian.name}
                    </h1>
                    <div className="mt-2 text-sm font-semibold text-white/85">
                      {malaysian.location}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <a
                    href={malaysian.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary justify-center shadow-lg"
                  >
                    Visit website
                  </a>
                  <Link
                    to={`/apply?interest=${encodeURIComponent(malaysian.id)}`}
                    className="btn-secondary justify-center bg-white/95 text-slate-900 ring-white/30 hover:bg-white"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="card p-6 sm:p-7 animate-fade-up">
              <div className="text-sm font-extrabold text-slate-900">About</div>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-700">
                {malaysian.about.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="card p-6 animate-fade-up">
              <div className="text-sm font-extrabold text-slate-900">Quick facts</div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-500">Type</dt>
                  <dd className="text-right font-semibold text-slate-900">{malaysian.kind}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-500">Campuses / location</dt>
                  <dd className="text-right font-semibold text-slate-900">{malaysian.location}</dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-500">Official site</dt>
                  <dd className="max-w-[16rem] text-right">
                    <a
                      href={malaysian.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-semibold text-brand-700 hover:underline"
                    >
                      {malaysian.websiteUrl.replace(/^https?:\/\//, '')}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card p-6 animate-fade-up">
              <div className="text-sm font-extrabold text-slate-900">Next steps</div>
              <p className="mt-2 text-sm text-slate-600">
                Browse programmes in our catalogue, or start an application and tell us your
                preferred institution.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Link to="/programs" className="btn-secondary justify-center">
                  Browse programmes
                </Link>
                <Link
                  to={`/apply?interest=${encodeURIComponent(malaysian.id)}`}
                  className="btn-primary justify-center"
                >
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!catalogUniversity) {
    return (
      <div className="container-page py-14">
        <div className="card p-6">
          <div className="text-lg font-extrabold text-slate-900">University not found</div>
          <p className="mt-2 text-sm text-slate-600">
            The university you’re looking for doesn’t exist.
          </p>
          <div className="mt-4">
            <Link to="/universities" className="btn-secondary">
              Back to Universities
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container-page py-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
              <span className="text-xs font-extrabold">{catalogUniversity.logoText}</span>
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {catalogUniversity.name}
              </h1>
              <div className="mt-1 text-sm text-slate-600">{catalogUniversity.location}</div>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-sm text-slate-600">
            {catalogUniversity.description}
          </p>
        </div>
        <Link
          to={`/apply?university=${encodeURIComponent(catalogUniversity.id)}`}
          className="btn-primary"
        >
          Apply Now
        </Link>
      </div>

      <div className="mt-8 card p-6">
        <div className="text-sm font-extrabold text-slate-900">Programs offered</div>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {uniPrograms.map((p) => (
            <div key={p.id} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200/70">
              <div className="text-xs font-bold text-brand-700">{p.category}</div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">{p.name}</div>
              <div className="mt-1 text-sm text-slate-600">Duration: {p.duration}</div>
              <p className="mt-3 line-clamp-3 text-sm text-slate-600">{p.description}</p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <Link to={`/programs/${p.id}`} className="btn-secondary">
                  View
                </Link>
                <Link
                  to={`/apply?university=${encodeURIComponent(catalogUniversity.id)}&program=${encodeURIComponent(p.id)}`}
                  className="btn-primary"
                >
                  Apply
                </Link>
              </div>
            </div>
          ))}
        </div>
        {uniPrograms.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">No programs listed yet.</p>
        ) : null}
      </div>
    </div>
  )
}
