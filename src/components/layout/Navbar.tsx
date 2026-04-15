import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, BookOpen, Monitor } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.ts'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Projects', to: '/projects' },
  { label: 'Talks', to: '/talks' },
  { label: 'Blog', to: '/blog' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

const colors = {
  goodreads: {
    headerBg:     '#FAF8F6',
    headerBorder: '#D6D0C4',
    text:         '#382110',
    drawerBg:     '#F0EDE6',
    drawerBorder: '#D6D0C4',
    activeBg:     '#E8E0D0',
    logoFill:     '#408558',
    cta:          '#408558',
    ctaHover:     '#2d6041',
  },
  kindle: {
    headerBg:     '#f5ede9',
    headerBorder: '#d9d3cc',
    text:         '#1a1a1a',
    drawerBg:     '#ede9df',
    drawerBorder: '#d9d3cc',
    activeBg:     '#e8dfd5',
    logoFill:     '#1a1a1a',
    cta:          '#3a3a3a',   /* Muted dark gray button */
    ctaHover:     '#1a1a1a',   /* Darker on hover */
  },
}

function originFromEvent(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

export function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const rippleNavigate = useRippleNavigate()

  const c = colors[theme]

  const isActive = (to: string) =>
    to === '/'
      ? location.pathname === '/'
      : location.pathname === to || location.pathname.startsWith(to + '/')

  function handleNavClick(e: React.MouseEvent<HTMLElement>, to: string, label?: string) {
    e.preventDefault()
    track('nav_click', { to, label: label ?? to })
    rippleNavigate(to, originFromEvent(e))
  }

  return (
    <header
      className="sticky top-0 z-50 transition-colors duration-200"
      style={{ backgroundColor: c.headerBg, borderBottom: `1px solid ${c.headerBorder}` }}
    >
      <div className="gr-container-wide">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/', 'Logo')}
            className="flex items-center"
            style={{ textDecoration: 'none' }}
            aria-label="Yatheesh Konduru home"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="28" height="28">
              <rect width="32" height="32" rx="6" fill={c.logoFill}/>
              <text
                x="16"
                y="22"
                textAnchor="middle"
                fontFamily="Georgia, 'Times New Roman', serif"
                fontSize="16"
                fontWeight="700"
                fill="#ffffff"
                letterSpacing="-0.5"
              >YK</text>
            </svg>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => handleNavClick(e, link.to, link.label)}
                className="px-3.5 py-2 rounded text-sm font-medium transition-colors"
                style={{
                  color: c.text,
                  textDecoration: isActive(link.to) ? 'underline' : 'none',
                  cursor: 'pointer',
                }}
              >
                {link.label}
              </a>
            ))}

            {/* Theme toggle */}
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                track('theme_toggle', { from: theme, to: theme === 'goodreads' ? 'kindle' : 'goodreads' })
                toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
              }}
              className="ml-2 p-2 rounded transition-colors"
              style={{ color: c.text, background: 'transparent', border: 'none', cursor: 'pointer' }}
              aria-label={theme === 'goodreads' ? 'Switch to Kindle theme' : 'Switch to GoodReads theme'}
              title={theme === 'goodreads' ? 'Switch to Kindle theme' : 'Switch to GoodReads theme'}
            >
              {theme === 'goodreads' ? <BookOpen size={16} /> : <Monitor size={16} />}
            </button>

            {/* CTA */}
            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-xs font-semibold px-4 py-1.5 rounded transition-colors"
              style={{ textDecoration: 'none', backgroundColor: c.cta, color: '#ffffff' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = c.ctaHover }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = c.cta }}
            >
              Connect
            </a>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                track('theme_toggle', { from: theme, to: theme === 'goodreads' ? 'kindle' : 'goodreads' })
                toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
              }}
              className="p-1.5 rounded transition-colors"
              style={{ color: c.text, background: 'transparent', border: 'none', cursor: 'pointer' }}
              aria-label={theme === 'goodreads' ? 'Switch to Kindle theme' : 'Switch to GoodReads theme'}
            >
              {theme === 'goodreads' ? <BookOpen size={18} /> : <Monitor size={18} />}
            </button>
            <button
              type="button"
              className="p-1 transition-colors"
              style={{ color: c.text, background: 'transparent', border: 'none', cursor: 'pointer' }}
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden md:hidden transition-colors duration-200"
            style={{ backgroundColor: c.drawerBg, borderTop: `1px solid ${c.drawerBorder}` }}
          >
            <nav aria-label="Mobile navigation" className="gr-container py-3 flex flex-col gap-0.5">
              {navLinks.map((link) => (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleNavClick(e, link.to, link.label)
                  }}
                  className="px-3 py-2.5 rounded text-sm font-medium transition-colors"
                  style={{
                    textDecoration: 'none',
                    color: c.text,
                    backgroundColor: isActive(link.to) ? c.activeBg : 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://www.linkedin.com/in/yatheeshkonduru/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 text-center text-xs font-semibold px-4 py-2 rounded"
                style={{ textDecoration: 'none', backgroundColor: c.cta, color: '#ffffff' }}
                onClick={() => setMobileOpen(false)}
              >
                Connect on LinkedIn
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
