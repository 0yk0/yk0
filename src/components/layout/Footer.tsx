import { Linkedin, Mail, Github } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border)] mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <small className="text-[var(--text-secondary)] text-sm">
            © {currentYear} Yatheesh Konduru. All rights reserved.
          </small>

          <nav aria-label="Social media links">
            <ul className="flex items-center gap-4" role="list">
              <li>
                <a
                  href="https://www.linkedin.com/in/yatheeshkonduru/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Connect on LinkedIn"
                >
                  <Linkedin size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:yatheesh.konduru@outlook.com"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Send email"
                >
                  <Mail size={20} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/0yk0/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="View GitHub profile"
                >
                  <Github size={20} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
