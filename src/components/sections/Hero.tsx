import { motion } from 'framer-motion'
import { Linkedin, Mail, Github, MapPin, CheckCircle, ArrowRight } from 'lucide-react'
import profilePhoto from '../../assets/yatheesh_profile_photo.jpeg'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { track } from '../../lib/analytics.ts'

const highlights = [
  { text: 'Scaled React platforms to 10K+ concurrent users in enterprise environments', color: '#F5C542' },
  { text: 'Built React + Electron hybrid apps field engineers rely on daily — offline-first, always-on', color: '#2563EB' },
  { text: 'Cut build times 60% with micro-frontend migration across 6 teams', color: '#10B981' },
  { text: 'Shipped design systems with 100+ components and WCAG 2.1 AA compliance', color: '#EC4899' },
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
              {/* Profile photo with gradient ring */}
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-full"
                  style={{ backgroundColor: '#F5C542' }}
                />
                {/* Inner white border for clean separation */}
                <div
                  className="absolute -inset-1 rounded-full"
                  style={{ backgroundColor: 'var(--bg)' }}
                />
                <img
                  src={profilePhoto}
                  alt="Yatheesh Konduru"
                  className="relative w-44 h-44 md:w-56 md:h-56 object-cover rounded-full"
                  style={{ border: '4px solid var(--bg)' }}
                />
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
                  <Linkedin size={16} />
                  LinkedIn
                </a>
                <a
                  href="mailto:yatheesh.konduru@outlook.com"
                  className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <Mail size={16} />
                  Email
                </a>
                <a
                  href="https://github.com/0yk0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <Github size={16} />
                  GitHub
                </a>
              </div>
            </div>

            {/* Right column — bio */}
            <div className="flex-1 min-w-0">
              {/* Badge */}
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
                style={{ backgroundColor: '#FEF3C7', color: '#92400e', border: '1px solid #F5C542' }}
              >
                <CheckCircle size={13} />
                Open to Opportunities / Work
              </div>

              <h1
                className="mb-2 text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight"
                style={{ color: 'var(--text)' }}
              >
                Yatheesh Konduru
              </h1>

              <p
                className="mb-2 text-lg md:text-xl font-semibold"
                style={{ color: 'var(--text-muted)' }}
              >
                UI Architect / Principal Frontend Engineer
              </p>

              <p
                className="mb-6 text-sm flex items-center gap-1.5"
                style={{ color: 'var(--text-subtle)' }}
              >
                <MapPin size={14} />
                Bangalore, India
              </p>

              {/* Bio card */}
              <div
                className="mb-8 p-6 rounded-2xl"
                style={{
                  backgroundColor: 'var(--surface)',
                  border: '2px solid var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-body)' }}>
                  I architect <strong style={{ color: 'var(--text)' }}>frontend systems that don't break</strong> —
                  apps that run offline for weeks, handle massive datasets, and serve thousands of
                  concurrent users without a hiccup.
                </p>
                <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-body)' }}>
                  <strong style={{ color: 'var(--text)' }}>15 years</strong> building React platforms for
                  enterprises that can't afford downtime: field operations, real-time dashboards, and
                  hybrid desktop apps used by teams worldwide.
                </p>
              </div>

              {/* Highlights list */}
              <h2
                className="mb-4 text-xs font-bold uppercase tracking-widest"
                style={{ color: 'var(--text-subtle)' }}
              >
                What I bring
              </h2>
              <ul className="space-y-3 mb-8">
                {highlights.map((item) => (
                  <li key={item.text} className="flex items-start gap-3 text-sm" style={{ color: 'var(--text-body)' }}>
                    <span
                      className="mt-1.5 h-2.5 w-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    {item.text}
                  </li>
                ))}
              </ul>

              {/* CTA strip */}
              <div className="flex flex-wrap gap-3">
                <a href="/projects" onClick={(e) => handleRippleClick(e, '/projects')} className="gr-btn gr-btn-primary text-sm" style={{ textDecoration: 'none' }}>
                  View Projects
                  <ArrowRight size={16} />
                </a>
                <a href="/expertise" onClick={(e) => handleRippleClick(e, '/expertise')} className="gr-btn gr-btn-secondary text-sm" style={{ textDecoration: 'none' }}>
                  My Expertise
                </a>
                <a href="/blog" onClick={(e) => handleRippleClick(e, '/blog')} className="gr-btn gr-btn-ghost text-sm" style={{ textDecoration: 'none' }}>
                  Read the Blog
                </a>
              </div>
            </div>
          </div>

          {/* What I'm Looking For */}
          <div
            className="mt-14 p-8 rounded-2xl"
            style={{
              background: 'linear-gradient(135deg, #FEF3C7 0%, #ffffff 100%)',
              border: '2px solid #F5C542',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-start md:gap-8">
              <div className="flex-1">
                <h2
                  className="mb-3 text-xl font-bold"
                  style={{ color: '#92400e' }}
                >
                  What I'm Looking For
                </h2>
                <p className="text-base leading-relaxed" style={{ color: '#78350f' }}>
                  <strong>UI Architect / Principal Frontend Engineer</strong> roles
                  where frontend architecture directly impacts product quality — not just styling pixels.
                  I want teams that care about offline resilience, performance budgets, and building
                  systems that scale with the organization.
                </p>
              </div>
              <div className="mt-4 md:mt-0 flex-shrink-0">
                <a
                  href="/resume"
                  onClick={(e) => handleRippleClick(e, '/resume')}
                  className="gr-btn text-sm font-bold"
                  style={{
                    textDecoration: 'none',
                    backgroundColor: '#111827',
                    color: '#ffffff',
                    border: '2px solid #111827',
                  }}
                >
                  View Resume
                  <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pulse animation */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  )
}
