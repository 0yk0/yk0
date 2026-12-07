import { motion } from 'framer-motion'
import { Linkedin, Mail, Github, MapPin, CheckCircle, ArrowRight } from 'lucide-react'
import profilePhoto from '../../assets/yatheesh_profile_photo.jpeg'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const highlights = [
  { text: 'Led 15-engineer teams on two enterprise products, owning architecture, delivery, and technology-stack decisions', color: 'var(--marker-strong)' },
  { text: 'Owned the architecture behind platforms serving 10K+ active users in disconnected and real-time environments', color: 'var(--pencil-blue)' },
  { text: 'Set the direction for a 6-team micro-frontend migration and a governed 100+ component design system', color: 'var(--pencil-green)' },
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
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Hero layout */}
          <div className="flex flex-col gap-10 md:flex-row md:gap-16 md:items-start">
            {/* Left column — photo + quick links */}
            <div className="flex-shrink-0 flex flex-col items-center gap-5">
              {/* Profile photo, ink-framed */}
              <div className="sketch-photo sketch-photo--round w-44 h-44 md:w-56 md:h-56">
                <img src={profilePhoto} alt="Yatheesh Konduru" />
              </div>

              {/* Social links */}
              <div className="flex flex-col gap-3 w-full max-w-[220px]">
                <a
                  href="https://www.linkedin.com/in/yatheeshkonduru/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-blue text-sm w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <Linkedin size={16} aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href="mailto:yatheesh.konduru@outlook.com"
                  className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <Mail size={16} aria-hidden="true" />
                  Email
                </a>
                <a
                  href="https://github.com/0yk0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <Github size={16} aria-hidden="true" />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right column — bio */}
            <div className="flex-1 min-w-0">
              {/* Badge */}
              <div className="sketch-badge sketch-badge--yellow mb-4">
                <CheckCircle size={13} aria-hidden="true" />
                Open to Remote Roles · EU Hours
              </div>

              <h1 className="mb-2 text-4xl md:text-5xl lg:text-6xl leading-tight">
                Yatheesh Konduru
              </h1>

              <p className="mb-2 text-lg md:text-xl" style={{ color: 'var(--ink-muted)' }}>
                Software Architect / Principal Engineer
              </p>

              <p className="mb-4 text-sm" style={{ color: 'var(--ink-subtle)' }}>
                15 years owning architecture, teams, and delivery for enterprise systems.
              </p>

              <p className="mb-6 text-sm flex items-center gap-1.5" style={{ color: 'var(--ink-subtle)' }}>
                <MapPin size={14} aria-hidden="true" />
                Bangalore, India
              </p>

              {/* Bio card */}
              <div className="gr-card mb-8 p-6">
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  I set technical direction for products that can't afford to fail: field operations,
                  real-time dashboards, and hybrid desktop apps people rely on all day. I own the
                  <strong style={{ color: 'var(--ink)' }}> architecture and the delivery</strong>, and I stay
                  close enough to the code to keep both honest.
                </p>
                <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  15 years building React platforms for enterprises that can't afford downtime — leading
                  15-engineer teams, <strong style={{ color: 'var(--ink)' }}>choosing the technology stack</strong>,
                  and carrying the outcome from requirements to release.
                </p>
              </div>

              {/* Highlights list */}
              <h2
                className="mb-4 text-xs uppercase tracking-widest"
                style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
              >
                What I bring
              </h2>
              <ul className="space-y-3 mb-8 list-none p-0">
                {highlights.map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm" style={{ color: 'var(--ink-soft)' }}>
                    <span
                      className="mt-1.5 flex-shrink-0"
                      aria-hidden="true"
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '48% 52% 45% 55% / 52% 46% 54% 48%',
                        backgroundColor: item.color,
                        border: '1.5px solid var(--ink)',
                      }}
                    />
                    {item.text}
                  </li>
                ))}
              </ul>

              {/* CTA strip */}
              <div className="flex flex-wrap gap-3">
                <a href="/projects" onClick={(e) => handleRippleClick(e, '/projects')} className="gr-btn gr-btn-primary text-sm" style={{ textDecoration: 'none' }}>
                  View Projects
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="/expertise" onClick={(e) => handleRippleClick(e, '/expertise')} className="gr-btn gr-btn-secondary text-sm" style={{ textDecoration: 'none' }}>
                  How I Architect
                </a>
                <a href="/blog" onClick={(e) => handleRippleClick(e, '/blog')} className="gr-btn gr-btn-ghost text-sm" style={{ textDecoration: 'none' }}>
                  Read the Blog
                </a>
              </div>
            </div>
          </div>

          {/* What I'm Looking For */}
          <div className="gr-card mt-14 p-8">
            <div className="flex flex-col md:flex-row md:items-start md:gap-8">
              <div className="flex-1">
                <h2 className="mb-3 text-xl">
                  <span className="marker">What I'm Looking For</span>
                </h2>
                <p className="text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                  <strong style={{ color: 'var(--ink)' }}>Software Architect or Principal Engineer</strong> roles
                  where the scope runs beyond a single team — setting technical direction, choosing the stack,
                  and staying accountable for delivery.
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex-shrink-0">
                <a
                  href="/resume"
                  onClick={(e) => handleRippleClick(e, '/resume')}
                  className="gr-btn gr-btn-secondary text-sm"
                  style={{ textDecoration: 'none' }}
                >
                  View Resume
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
