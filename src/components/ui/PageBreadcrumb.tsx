import { ChevronRight, Home } from 'lucide-react'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'

interface Crumb {
  label: string
  to?: string
}

interface PageBreadcrumbProps {
  crumbs: Crumb[]
}

/**
 * Clean breadcrumb navigation with modern styling.
 */
export function PageBreadcrumb({ crumbs }: PageBreadcrumbProps) {
  const rippleNavigate = useRippleNavigate()

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <nav
      aria-label="Breadcrumb"
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <div className="gr-container py-3">
        <ol className="flex items-center gap-1.5 flex-wrap" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {/* Home */}
          <li className="flex items-center gap-1">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              className="flex items-center gap-1 text-xs font-medium transition-colors hover:underline rounded-lg px-2 py-1"
              style={{ color: 'var(--link)', textDecoration: 'none', cursor: 'pointer' }}
              aria-label="Home"
            >
              <Home size={12} strokeWidth={2} />
              <span>Home</span>
            </a>
          </li>

          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1
            return (
              <li key={crumb.label} className="flex items-center gap-1">
                <ChevronRight
                  size={12}
                  strokeWidth={2}
                  style={{ color: 'var(--text-subtle)', flexShrink: 0 }}
                  aria-hidden="true"
                />
                {isLast || !crumb.to ? (
                  <span
                    className="text-xs font-medium truncate px-2 py-1 rounded-lg"
                    style={{ color: 'var(--text-muted)', maxWidth: '40ch' }}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <a
                    href={crumb.to}
                    onClick={(e) => handleClick(e, crumb.to!)}
                    className="text-xs font-medium transition-colors hover:underline rounded-lg px-2 py-1"
                    style={{ color: 'var(--link)', textDecoration: 'none', cursor: 'pointer' }}
                  >
                    {crumb.label}
                  </a>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
