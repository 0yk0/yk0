import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, Github } from 'lucide-react'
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

function originFromEvent(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
}

export function Navbar() {
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, toggleTheme] = useTheme()
  const rippleNavigate = useRippleNavigate()

  const isDark = theme === 'dark'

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
      className="sticky top-0 z-50 transition-all duration-200"
      style={{
        backgroundColor: isDark ? '#0f172a' : '#ffffff',
        boxShadow: isDark ? '0 1px 3px rgba(0,0,0,0.4)' : '0 1px 3px rgba(0,0,0,0.08)',
      }}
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
            <div
              className="flex items-center justify-center rounded-xl"
              style={{
                width: 36,
                height: 36,
                backgroundColor: '#F5C542',
              }}
            >
              <span
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#111827',
                  letterSpacing: '-0.5',
                }}
              >YK</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => handleNavClick(e, link.to, link.label)}
                className="px-3.5 py-2 rounded-xl text-sm font-medium transition-all"
                style={{
                  color: isActive(link.to) ? (isDark ? '#f1f5f9' : '#111827') : (isDark ? '#94a3b8' : '#6b7280'),
                  backgroundColor: isActive(link.to) ? (isDark ? '#1e293b' : '#f3f4f6') : 'transparent',
                  textDecoration: 'none',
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
                track('theme_toggle', { from: theme, to: theme === 'light' ? 'dark' : 'light' })
                toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
              }}
              className="ml-2 p-2 rounded-xl transition-all"
              style={{
                color: isDark ? '#94a3b8' : '#6b7280',
                background: 'transparent',
                border: `1px solid ${isDark ? '#334155' : '#e5e7eb'}`,
                cursor: 'pointer',
              }}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            {/* GitHub */}
            <a
              href="https://github.com/0yk0"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 p-2 rounded-xl transition-all"
              style={{
                color: isDark ? '#94a3b8' : '#6b7280',
                border: `1px solid ${isDark ? '#334155' : '#e5e7eb'}`,
                cursor: 'pointer',
              }}
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>

            {/* CTA */}
            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 text-xs font-bold px-5 py-2 rounded-full transition-all"
              style={{
                textDecoration: 'none',
                backgroundColor: '#F5C542',
                color: '#111827',
                boxShadow: '0 2px 8px rgba(245, 197, 66, 0.3)',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#E5B532' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = '#F5C542' }}
            >
              Connect
            </a>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                track('theme_toggle', { from: theme, to: theme === 'light' ? 'dark' : 'light' })
                toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
              }}
              className="p-2 rounded-xl transition-all"
              style={{
                color: isDark ? '#94a3b8' : '#6b7280',
                background: 'transparent',
                border: `1px solid ${isDark ? '#334155' : '#e5e7eb'}`,
                cursor: 'pointer',
              }}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="p-2 rounded-xl transition-all"
              style={{
                color: isDark ? '#94a3b8' : '#6b7280',
                background: 'transparent',
                border: `1px solid ${isDark ? '#334155' : '#e5e7eb'}`,
                cursor: 'pointer',
              }}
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
            className="overflow-hidden md:hidden"
            style={{
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              borderTop: `1px solid ${isDark ? '#334155' : '#e5e7eb'}`,
            }}
          >
            <nav aria-label="Mobile navigation" className="gr-container py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleNavClick(e, link.to, link.label)
                  }}
                  className="px-4 py-3 rounded-xl text-sm font-medium transition-all"
                  style={{
                    textDecoration: 'none',
                    color: isActive(link.to) ? (isDark ? '#f1f5f9' : '#111827') : (isDark ? '#94a3b8' : '#6b7280'),
                    backgroundColor: isActive(link.to) ? (isDark ? '#1e293b' : '#f3f4f6') : 'transparent',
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
                className="mt-2 text-center text-xs font-bold px-5 py-3 rounded-full"
                style={{
                  textDecoration: 'none',
                  backgroundColor: '#F5C542',
                  color: '#111827',
                }}
                onClick={() => setMobileOpen(false)}
              >
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com/0yk0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center text-xs font-bold px-5 py-3 rounded-full flex items-center justify-center gap-2"
                style={{
                  textDecoration: 'none',
                  border: `2px solid ${isDark ? '#334155' : '#e5e7eb'}`,
                  color: isDark ? '#94a3b8' : '#6b7280',
                }}
                onClick={() => setMobileOpen(false)}
              >
                <Github size={14} />
                GitHub
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
