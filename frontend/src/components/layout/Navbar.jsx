import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'

const links = [
  { to: '/#services', label: 'Services' },
  { to: '/estimator', label: 'Estimator' },
  { to: '/reviews', label: 'Reviews' }
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link to="/" aria-label="Maham's Vision home">
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className="text-sm font-medium text-slate-600 hover:text-indigo transition-colors"
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden md:block">
          <Link to="/estimator" className="btn-primary text-sm">
            Get a Quote
          </Link>
        </div>

        <button
          className="md:hidden p-2 text-slate-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-white px-5 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <NavLink key={l.label} to={l.to} className="text-sm font-medium text-slate-700" onClick={() => setOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/estimator" className="btn-primary text-sm text-center" onClick={() => setOpen(false)}>
            Get a Quote
          </Link>
        </div>
      )}
    </header>
  )
}
