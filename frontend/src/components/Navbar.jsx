import { NavLink } from 'react-router-dom'
import { profile } from '../data/site'

const linkClass = ({ isActive }) =>
  `text-sm font-mono uppercase tracking-wide transition-colors ${
    isActive ? 'text-accent' : 'text-muted hover:text-ink'
  }`

export default function Navbar() {
  return (
    <header className="border-b border-line">
      <div className="max-w-3xl mx-auto px-6 py-5 flex items-center justify-between">
        <NavLink to="/" className="font-display font-semibold text-lg tracking-tight">
          {profile.name}
        </NavLink>
        <nav className="flex gap-6">
          <NavLink to="/" className={linkClass} end>
            Home
          </NavLink>
          <NavLink to="/blog" className={linkClass}>
            Log
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
