import { Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="mt-16 transition-colors duration-200"
      style={{ backgroundColor: 'var(--gr-cream)', borderTop: '1px solid var(--gr-tan)' }}
    >
      <div className="gr-container">
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs py-6"
          style={{ color: 'var(--gr-mocha)' }}
        >
          <div className="flex items-center gap-3">
            <span>© {year} Yatheesh Konduru · Bangalore, India</span>
            <Link
              to="/privacy"
              className="hover:underline"
              style={{ color: 'var(--gr-mocha)', textDecoration: 'none' }}
            >
              Privacy Policy
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:underline"
              style={{ color: 'var(--gr-mocha)', textDecoration: 'none' }}
            >
              <Linkedin size={13} />
              LinkedIn
            </a>
            <a
              href="mailto:yatheesh.konduru@outlook.com"
              className="flex items-center gap-1.5 hover:underline"
              style={{ color: 'var(--gr-mocha)', textDecoration: 'none' }}
            >
              <Mail size={13} />
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
