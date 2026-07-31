import { motion } from 'framer-motion'
import { ContactForm } from '../ui/ContactForm.tsx'
import { Mail, Github, MessageCircle } from 'lucide-react'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'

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
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#D1FAE5', color: '#065F46', border: '1px solid #10B981' }}
          >
            <MessageCircle size={13} />
            Contact
          </div>

          <h1
            id="contact-heading"
            className="mb-3 text-3xl md:text-4xl lg:text-5xl font-extrabold"
            style={{ color: 'var(--text)' }}
          >
            Get in Touch
          </h1>
          <p className="mb-12 text-base leading-relaxed" style={{ color: 'var(--text-muted)', maxWidth: '60ch' }}>
            Interested in a <strong style={{ color: 'var(--text)' }}>UI Architect / Principal Frontend Engineer</strong> conversation?
            Share the role, team, or product context and I will reply with the most relevant experience.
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
            className="space-y-5"
          >
            {/* Direct email card */}
            <div
              className="gr-card p-6"
              style={{
                background: 'linear-gradient(135deg, #FEF3C7 0%, #ffffff 100%)',
                border: '2px solid #F5C542',
              }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: '#F5C542' }}
              >
                <Mail size={20} style={{ color: '#111827' }} />
              </div>
              <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text)' }}>
                Direct Email
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
                Best for detailed role discussions and architecture conversations.
              </p>
              <a
                href="mailto:yatheesh.konduru@outlook.com"
                className="text-sm font-semibold break-all"
                style={{ color: '#2563EB' }}
              >
                yatheesh.konduru@outlook.com
              </a>
            </div>

            {/* LinkedIn card */}
            <div
              className="gr-card p-6"
              style={{ border: '2px solid #DBEAFE' }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: '#DBEAFE' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="#2563EB">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text)' }}>
                LinkedIn
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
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
            <div
              className="gr-card p-6"
              style={{ border: '2px solid var(--border)' }}
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl mb-4"
                style={{ backgroundColor: 'var(--surface-inset)' }}
              >
                <Github size={20} style={{ color: 'var(--text)' }} />
              </div>
              <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text)' }}>
                GitHub
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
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
            <div
              className="gr-card p-6"
              style={{ border: '2px solid var(--border)' }}
            >
              <h3 className="text-base font-bold mb-1" style={{ color: 'var(--text)' }}>
                Resume
              </h3>
              <p className="text-sm mb-3" style={{ color: 'var(--text-muted)' }}>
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
