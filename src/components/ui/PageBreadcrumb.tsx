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
 * Hand-drawn breadcrumb trail.
 */
export function PageBreadcrumb({ crumbs }: PageBreadcrumbProps) {
  const rippleNavigate = useRippleNavigate()

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <nav aria-label="Breadcrumb">
      <div className="gr-container pt-3">
        <ol className="flex items-center gap-1.5 flex-wrap m-0 p-0 list-none">
          <li className="flex items-center gap-1">
            <a
              href="/"
              onClick={(e) => handleClick(e, '/')}
              className="sketch-crumb"
              aria-label="Home"
            >
              <Home size={12} strokeWidth={2} aria-hidden="true" />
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
                  style={{ color: 'var(--ink-subtle)', flexShrink: 0 }}
                  aria-hidden="true"
                />
                {isLast || !crumb.to ? (
                  <span
                    className="sketch-crumb truncate"
                    style={{ color: 'var(--ink-muted)', maxWidth: '40ch' }}
                    aria-current={isLast ? 'page' : undefined}
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <a
                    href={crumb.to}
                    onClick={(e) => handleClick(e, crumb.to!)}
                    className="sketch-crumb"
                  >
                    {crumb.label}
                  </a>
                )}
              </li>
            )
          })}
        </ol>
        <div className="sketch-rule mt-3" aria-hidden="true" />
      </div>
    </nav>
  )
}
