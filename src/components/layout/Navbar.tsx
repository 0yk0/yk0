import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Moon, Sun, Github } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.ts'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Architecture', to: '/expertise' },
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

  function handleThemeToggle(e: React.MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    track('theme_toggle', { from: theme, to: theme === 'light' ? 'dark' : 'light' })
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <header className="site-nav">
      <div className="gr-container-wide">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/', 'Logo')}
            className="site-logo"
            aria-label="Yatheesh Konduru home"
          >
            <span className="site-logo-mark">YK</span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => handleNavClick(e, link.to, link.label)}
                className="sketch-nav-link"
                data-active={isActive(link.to)}
              >
                {link.label}
              </a>
            ))}

            <button
              type="button"
              onClick={handleThemeToggle}
              className="sketch-icon-btn ml-2"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href="https://github.com/0yk0"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-icon-btn ml-2"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>

            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="gr-btn gr-btn-primary gr-btn--sm ml-1"
            >
              Connect
            </a>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={handleThemeToggle}
              className="sketch-icon-btn"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              type="button"
              className="sketch-icon-btn"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <div className="sketch-rule site-nav-rule" aria-hidden="true" />

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="site-nav-drawer overflow-hidden md:hidden"
          >
            <div className="sketch-rule" aria-hidden="true" />
            <nav aria-label="Mobile navigation" className="gr-container py-3 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.to}
                  href={link.to}
                  onClick={(e) => {
                    setMobileOpen(false)
                    handleNavClick(e, link.to, link.label)
                  }}
                  className="sketch-nav-link w-full"
                  data-active={isActive(link.to)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://www.linkedin.com/in/yatheeshkonduru/"
                target="_blank"
                rel="noopener noreferrer"
                className="gr-btn gr-btn-primary mt-2 w-full"
                onClick={() => setMobileOpen(false)}
              >
                Connect on LinkedIn
              </a>
              <a
                href="https://github.com/0yk0"
                target="_blank"
                rel="noopener noreferrer"
                className="gr-btn gr-btn-secondary mt-1 w-full"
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
