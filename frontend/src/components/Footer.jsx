import { profile } from '../data/site'

export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between gap-3 text-sm text-muted font-mono">
        <span>
          {profile.name} · {profile.version}
        </span>
        <div className="flex gap-4">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} className="hover:text-accent transition-colors">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
