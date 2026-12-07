import { motion } from 'framer-motion'
import { ContactForm } from '../ui/ContactForm.tsx'
import { Mail, Github, MessageCircle, Globe } from 'lucide-react'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'

const availability = [
  { label: 'Now', value: 'Bangalore, India · IST (UTC+5:30)' },
  { label: 'Remote', value: 'EU hours · 4+ hours overlap with CET' },
  { label: 'Roles', value: 'Software Architect · Principal Engineer · Staff Engineer' },
  { label: 'Reply', value: 'Within 2 business days' },
]

export function Contact() {
  const rippleNavigate = useRippleNavigate()

  function handleRippleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <section aria-labelledby="contact-heading">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--green mb-4">
            <MessageCircle size={13} aria-hidden="true" />
            Contact
          </div>

          <h1
            id="contact-heading"
            className="mb-4 text-3xl md:text-4xl lg:text-5xl"
          >
            Get in Touch
          </h1>
          <p className="mb-12 text-base leading-relaxed" style={{ color: 'var(--ink-muted)', maxWidth: '60ch' }}>
            Hiring for a <strong style={{ color: 'var(--ink)' }}>Software Architect or Principal Engineer</strong>?
            Share the role, the team, and the problem the system has to solve — I will reply with the
            most relevant architecture work.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-[1fr_320px]">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <ContactForm />
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Availability */}
            <div className="gr-card p-6">
              <div
                className="sketch-icon-tile h-10 w-10 mb-4"
                style={{ backgroundColor: 'var(--marker)' }}
              >
                <Globe size={20} style={{ color: 'var(--marker-ink)' }} aria-hidden="true" />
              </div>
              <h3 className="text-base mb-3">Availability</h3>
              <dl className="space-y-2.5 list-none p-0 m-0">
                {availability.map((row) => (
                  <div key={row.label} className="text-sm">
                    <dt
                      className="mb-0.5 text-xs uppercase tracking-wider"
                      style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                    >
                      {row.label}
                    </dt>
                    <dd className="m-0 leading-snug" style={{ color: 'var(--ink-soft)' }}>
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Direct email card */}
            <div className="gr-card p-6">
              <div
                className="sketch-icon-tile h-10 w-10 mb-4"
                style={{ backgroundColor: 'var(--marker)' }}
              >
                <Mail size={20} style={{ color: 'var(--marker-ink)' }} aria-hidden="true" />
              </div>
              <h3 className="text-base mb-1">
                Direct Email
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
                Best for detailed role discussions and architecture conversations.
              </p>
              <a
                href="mailto:yatheesh.konduru@outlook.com"
                className="text-sm break-all"
                style={{ color: 'var(--ink)' }}
              >
                yatheesh.konduru@outlook.com
              </a>
            </div>

            {/* LinkedIn card */}
            <div className="gr-card p-6">
              <div
                className="sketch-icon-tile h-10 w-10 mb-4"
                style={{ backgroundColor: 'var(--pencil-blue-bg)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--pencil-blue)" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <h3 className="text-base mb-1">
                LinkedIn
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
                Connect for professional updates and networking.
              </p>
              <a
                href="https://www.linkedin.com/in/yatheeshkonduru/"
                target="_blank"
                rel="noopener noreferrer"
                className="gr-btn gr-btn-blue text-sm w-full justify-center"
                style={{ textDecoration: 'none' }}
              >
                Connect
              </a>
            </div>

            {/* GitHub card */}
            <div className="gr-card p-6">
              <div
                className="sketch-icon-tile h-10 w-10 mb-4"
                style={{ backgroundColor: 'var(--paper-inset)' }}
              >
                <Github size={20} style={{ color: 'var(--ink)' }} aria-hidden="true" />
              </div>
              <h3 className="text-base mb-1">
                GitHub
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
                Check out my open source work and projects.
              </p>
              <a
                href="https://github.com/0yk0"
                target="_blank"
                rel="noopener noreferrer"
                className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                style={{ textDecoration: 'none' }}
              >
                View Profile
              </a>
            </div>

            {/* Resume card */}
            <div className="gr-card p-6">
              <h3 className="text-base mb-1">
                Resume
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--ink-muted)' }}>
                Download my resume for a detailed overview.
              </p>
              <a
                href="/resume"
                onClick={(e) => handleRippleClick(e, '/resume')}
                className="gr-btn gr-btn-secondary text-sm w-full justify-center"
                style={{ textDecoration: 'none' }}
              >
                View Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
