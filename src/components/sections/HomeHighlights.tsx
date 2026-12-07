import { motion } from 'framer-motion'
import { ArrowRight, PenLine } from 'lucide-react'
import { getPostBySlug, formatDate } from '../../lib/blog.ts'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const impact = [
  {
    figure: '15',
    label: 'engineers per team',
    note: 'Two enterprise products, full ownership of architecture and delivery.',
    color: 'var(--marker-strong)',
  },
  {
    figure: '10K+',
    label: 'active users',
    note: 'Platforms in daily use across disconnected field environments.',
    color: 'var(--pencil-blue)',
  },
  {
    figure: '100K+',
    label: 'data points',
    note: 'Rendered live in a real-time visualization platform.',
    color: 'var(--pencil-green)',
  },
]

const featuredSlugs = [
  'ui-architecture-principles',
  'micro-frontend-architecture-guide',
  'offline-first-react-electron-apps',
]

export function HomeHighlights() {
  const rippleNavigate = useRippleNavigate()

  const featured = featuredSlugs
    .map((slug) => getPostBySlug(slug))
    .filter((post) => post !== undefined)

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    track('home_highlight_click', { to })
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <section aria-labelledby="impact-heading">
      <div className="gr-container" style={{ paddingTop: '0px', paddingBottom: '80px' }}>
        {/* Selected impact */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
        >
          <div className="sketch-badge sketch-badge--yellow mb-3" aria-hidden="true">
            <PenLine size={13} aria-hidden="true" />
            Selected Impact
          </div>
          <h2 id="impact-heading" className="sr-only">
            Selected impact
          </h2>

          <ul className="grid gap-6 md:grid-cols-3 list-none p-0 m-0 mt-6">
            {impact.map((item) => (
              <li key={item.figure} className="gr-card p-6">
                <p
                  className="m-0"
                  style={{
                    fontFamily: 'var(--font-hand)',
                    fontSize: '2.75rem',
                    lineHeight: 1,
                    color: 'var(--ink)',
                  }}
                >
                  <span className="marker">{item.figure}</span>
                </p>
                <p
                  className="mt-2 mb-2 text-xs uppercase tracking-wider"
                  style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                >
                  {item.label}
                </p>
                <p className="m-0 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  <span
                    aria-hidden="true"
                    className="inline-block mr-2 align-middle"
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '48% 52% 45% 55% / 52% 46% 54% 48%',
                      backgroundColor: item.color,
                      border: '1.5px solid var(--ink)',
                    }}
                  />
                  {item.note}
                </p>
              </li>
            ))}
          </ul>

          <p
            className="mt-4 mb-0 text-xs"
            style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
          >
            Program outcomes from the teams and products I led.
          </p>
        </motion.div>

        {/* Selected writing */}
        {featured.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="mt-14"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
              <div>
                <div className="sketch-badge sketch-badge--pink mb-3">Selected Writing</div>
                <h2 className="mb-0 text-2xl md:text-3xl">How I Think About Systems</h2>
              </div>
              <a
                href="/blog"
                onClick={(e) => handleClick(e, '/blog')}
                className="gr-btn gr-btn-ghost gr-btn--sm text-sm"
                style={{ textDecoration: 'none' }}
              >
                All Writing
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>

            <ul className="grid gap-4 md:grid-cols-3 list-none p-0 m-0">
              {featured.map((post) => (
                <li key={post.slug}>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => handleClick(e, `/blog/${post.slug}`)}
                    className="gr-card p-5 h-full block"
                    style={{ textDecoration: 'none' }}
                  >
                    <p
                      className="m-0 mb-2 text-xs"
                      style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                    >
                      {formatDate(post.date)}
                    </p>
                    <h3 className="text-base mb-2" style={{ color: 'var(--ink)' }}>
                      {post.title}
                    </h3>
                    <p
                      className="m-0 text-sm leading-relaxed"
                      style={{
                        color: 'var(--ink-muted)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {post.description}
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  )
}
