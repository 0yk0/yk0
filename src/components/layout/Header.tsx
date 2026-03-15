import { Link, useLocation } from 'react-router-dom'
import { ThemeToggle } from '../ui/ThemeToggle'
import { motion } from 'framer-motion'

export function Header() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/blog', label: 'Blog' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg-primary)]/80 border-b border-[var(--border)]/50 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--bg-primary)]/60">
      <nav aria-label="Primary navigation" className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" aria-label="Yatheesh Konduru — home" className="flex items-center group">
          <span className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors duration-300">
            YK
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <ul role="list" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className="relative text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                >
                  {item.label}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
