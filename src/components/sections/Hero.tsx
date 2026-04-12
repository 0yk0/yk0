import { motion } from 'framer-motion'
import { Linkedin, Mail, MapPin, CheckCircle } from 'lucide-react'
import profilePhoto from '../../assets/yatheesh_profile_photo.jpeg'
import { PageBreadcrumb } from '../ui/PageBreadcrumb.tsx'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const highlights = [
  '10+ years architecting enterprise-grade frontend systems',
  'React + Electron hybrid desktop applications for field engineers',
  'Micro-frontend architecture, design systems, offline-first patterns',
  'Performance engineering, data visualization, GenAI-assisted tooling',
]

export function Hero() {
  const rippleNavigate = useRippleNavigate()

  function handleRippleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    track('hero_cta_click', { to })
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <section aria-label="About Yatheesh Konduru">
      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'About' }]} />

      <div className="gr-container py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Two-column layout: photo + info */}
          <div className="flex flex-col gap-8 md:flex-row md:gap-12 md:items-start p-2">
            {/* Left column — photo + quick links */}
            <div className="flex-shrink-0 flex flex-col items-center md:items-start gap-4 md:w-52">
              <img
                src={profilePhoto}
                alt="Yatheesh Konduru"
                className="w-40 h-40 md:w-48 md:h-48 object-cover"
                style={{ border: '3px solid var(--gr-tan)', borderRadius: 6 }}
              />

              {/* Availability badge */}
              <div
                className="flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium w-full justify-center"
                style={{
                  backgroundColor: 'var(--gr-cream-dark)',
                  border: '1px solid var(--gr-tan)',
                  color: 'var(--gr-green-dark)',
                }}
              >
                <CheckCircle size={13} />
                Available for new roles
              </div>

              {/* Social links */}
              <div className="flex flex-col gap-2 w-full">
                <a
                  href="https://www.linkedin.com/in/yatheeshkonduru/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-primary text-xs w-full"
                  style={{ textDecoration: 'none' }}
                >
                  <Linkedin size={13} />
                  LinkedIn
                </a>
                <a
                  href="mailto:yatheesh.konduru@outlook.com"
                  className="gr-btn gr-btn-secondary text-xs w-full"
                  style={{ textDecoration: 'none' }}
                >
                  <Mail size={13} />
                  Email
                </a>
              </div>
            </div>

            {/* Right column — bio */}
            <div className="flex-1 min-w-0">
              <h1
                className="mb-1 text-3xl md:text-4xl font-bold"
                style={{ color: 'var(--gr-brown)', fontFamily: 'Georgia, serif' }}
              >
                Yatheesh Konduru
              </h1>
              <p
                className="mb-1 text-base font-medium"
                style={{ color: 'var(--gr-green)' }}
              >
                UI Architect / Principal Frontend Engineer
              </p>
              <p
                className="mb-5 text-sm flex items-center gap-1"
                style={{ color: 'var(--gr-mocha)' }}
              >
                <MapPin size={13} />
                Bangalore, India
              </p>

              <div
                className="mb-6 p-5 rounded"
                style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
              >
                <p className="text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
                  I design and architect{' '}
                  <strong style={{ color: 'var(--gr-brown)' }}>enterprise-grade frontend systems</strong>{' '}
                  that operate under real-world constraints — offline environments, large data
                  volumes, long-running sessions, and strict security requirements.
                </p>
                <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
                  Over <strong style={{ color: 'var(--gr-brown)' }}>10+ years</strong>, I've built complex
                  React-based platforms including{' '}
                  <strong style={{ color: 'var(--gr-brown)' }}>hybrid desktop applications</strong> (React +
                  Electron) used by field engineers and enterprise teams worldwide.
                </p>
              </div>

              {/* Highlights list */}
              <h2
                className="mb-3 text-sm font-semibold uppercase tracking-wider"
                style={{ color: 'var(--gr-mocha)' }}
              >
                What I bring
              </h2>
              <ul className="space-y-2 mb-7">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--gr-brown-mid)' }}>
                    <span style={{ color: 'var(--gr-green)', marginTop: 2, flexShrink: 0 }}>▸</span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA strip */}
              <div className="flex flex-wrap gap-3">
                <a href="/projects" onClick={(e) => handleRippleClick(e, '/projects')} className="gr-btn gr-btn-primary text-xs" style={{ textDecoration: 'none' }}>
                  View Projects
                </a>
                <a href="/expertise" onClick={(e) => handleRippleClick(e, '/expertise')} className="gr-btn gr-btn-secondary text-xs" style={{ textDecoration: 'none' }}>
                  My Expertise
                </a>
                <a href="/blog" onClick={(e) => handleRippleClick(e, '/blog')} className="gr-btn gr-btn-secondary text-xs" style={{ textDecoration: 'none' }}>
                  Read the Blog
                </a>
              </div>
            </div>
          </div>

          {/* What I'm looking for */}
          <div
            className="mt-12 p-6 rounded"
            style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
          >
            <h2
              className="mb-2 text-base font-bold"
              style={{ color: 'var(--gr-brown)', fontFamily: 'Georgia, serif' }}
            >
              What I'm Looking For
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
              <strong style={{ color: 'var(--gr-brown)' }}>UI Architect / Principal Frontend Engineer</strong> roles
              where frontend architecture, scale, and system thinking are first-class concerns. I thrive in
              environments tackling complex problems that demand thoughtful architectural decisions — hybrid,
              remote, or on-site.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
