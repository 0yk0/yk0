import { Linkedin, Mail, Github } from 'lucide-react'
import { Link } from 'react-router-dom'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer mt-16">
      <div className="gr-container">
        <div className="sketch-rule mb-6" aria-hidden="true" />
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm py-2 pb-8">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>&copy; {year} Yatheesh Konduru</span>
            <span aria-hidden="true">&middot;</span>
            <span aria-hidden="true">&middot;</span>
            <Link to="/privacy" className="sketch-crumb" style={{ padding: 0 }}>
              Privacy
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/0yk0"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-footer-link"
            >
              <Github size={13} aria-hidden="true" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="sketch-footer-link"
            >
              <Linkedin size={13} aria-hidden="true" />
              LinkedIn
            </a>
            <a href="mailto:yatheesh.konduru@outlook.com" className="sketch-footer-link">
              <Mail size={13} aria-hidden="true" />
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
