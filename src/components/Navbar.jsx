import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="bg-[#0f1e5c] shadow-lg sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-[#f0b429] py-1 px-4 text-center text-xs font-medium text-[#0f1e5c] tracking-wide">
        Government College of Engineering, Erode (Formerly IRTT) — Affiliated to Anna University, Chennai
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo + Title */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="https://www.gcee.ac.in/images/logo.png"
              alt="GCEE Logo"
              className="h-10 w-10 rounded-full ring-2 ring-[#f0b429] object-cover"
              onError={e => { e.target.style.display = 'none' }}
            />
            <div>
              <div className="text-white font-bold text-lg leading-tight font-serif">GCE Erode</div>
              <div className="text-[#f0b429] text-xs leading-tight">Government College of Engineering</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                  ${location.pathname === link.href || (link.href === '/about' && location.pathname.startsWith('/about'))
                    ? 'bg-[#f0b429] text-[#0f1e5c] font-semibold'
                    : 'text-gray-200 hover:bg-white/10 hover:text-white'}`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Hamburger */}
          <button
            id="nav-mobile-toggle"
            className="md:hidden text-white focus:outline-none p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className={`w-6 h-0.5 bg-white mb-1 transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
            <div className={`w-6 h-0.5 bg-white mb-1 transition-all ${menuOpen ? 'opacity-0' : ''}`} />
            <div className={`w-6 h-0.5 bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-white/20 pt-2">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-gray-200 hover:bg-white/10 rounded-md"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
