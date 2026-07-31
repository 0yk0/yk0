import { Linkedin, Mail, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useTheme } from '../../hooks/useTheme.ts'

export function Footer() {
  const year = new Date().getFullYear()
  const [theme] = useTheme()
  const isDark = theme === 'dark'

  return (
    <footer
      className="mt-16 transition-colors duration-200"
      style={{
        backgroundColor: isDark ? '#0f172a' : '#111827',
        borderTop: '3px solid #F5C542',
      }}
    >
      <div className="gr-container">
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-sm py-8"
          style={{ color: '#94a3b8' }}
        >
          <div className="flex items-center gap-2">
            <span>&copy; {year} Yatheesh Konduru</span>
            <span style={{ color: '#475569' }}>&middot;</span>
            <span>Bangalore, India</span>
            <span style={{ color: '#475569' }}>&middot;</span>
            <Link
              to="/privacy"
              className="hover:underline transition-colors"
              style={{ color: '#94a3b8', textDecoration: 'none' }}
            >
              Privacy
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/0yk0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:underline"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                border: '1px solid #334155',
              }}
            >
              <Github size={13} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yatheeshkonduru/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:underline"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                border: '1px solid #334155',
              }}
            >
              <Linkedin size={13} />
              LinkedIn
            </a>
            <a
              href="mailto:yatheesh.konduru@outlook.com"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:underline"
              style={{
                color: '#94a3b8',
                textDecoration: 'none',
                border: '1px solid #334155',
              }}
            >
              <Mail size={13} />
              Email
            </a>
          </div>
        </div>

        {/* Bottom accent */}
      </div>
    </footer>
  )
}
