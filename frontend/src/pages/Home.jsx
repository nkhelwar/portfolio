import { profile } from '../data/site'
import StatusTag from '../components/StatusTag'

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero: status readout instead of a generic banner */}
      <section>
        <div className="flex items-center gap-2 mb-6 font-mono text-xs text-muted uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-live" />
          {profile.status}
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-tight">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted">{profile.role} · {profile.location}</p>
        <p className="mt-6 text-xl leading-relaxed max-w-xl">{profile.tagline}</p>
      </section>

      {/* Bio */}
      <section className="mt-16 border-t border-line pt-10">
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted mb-4">About</h2>
        <p className="text-base leading-relaxed max-w-xl whitespace-pre-line">{profile.bio}</p>
      </section>

      {/* Skills */}
      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted mb-4">Stack</h2>
        <div className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 rounded-full border border-line text-sm font-mono"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects as a changelog, since this whole site literally is one */}
      <section className="mt-12">
        <h2 className="font-mono text-xs uppercase tracking-wide text-muted mb-4">Projects</h2>
        <ul className="space-y-4">
          {profile.projects.map((p) => (
            <li key={p.name} className="border border-line rounded-lg p-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h3 className="font-display font-semibold text-lg">{p.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted">{p.version}</span>
                  <StatusTag tone={p.status}>{p.status}</StatusTag>
                </div>
              </div>
              <p className="mt-2 text-muted text-sm leading-relaxed">{p.description}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="mt-12">
        <a
          href={`mailto:${profile.email}`}
          className="inline-block font-mono text-sm text-accent border border-accent rounded-full px-5 py-2 hover:bg-accentDim transition-colors"
        >
          {profile.email}
        </a>
      </section>
    </main>
  )
}
