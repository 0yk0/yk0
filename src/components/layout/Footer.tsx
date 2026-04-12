import { Linkedin, Mail } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.ts'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'

const colors = {
  goodreads: {
    bg:     '#faf8f6',
    border: '#D6D0C4',
    text:   '#1e1915',
    muted:  '#767676',
  },
  light: {
    bg:     '#ffffff',
    border: '#e5e7eb',
    text:   '#111827',
    muted:  '#6b7280',
  },
}

export function Footer() {
  const year = new Date().getFullYear()
  const [theme] = useTheme()
  const c = colors[theme]
  const rippleNavigate = useRippleNavigate()

  function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <footer
      className="mt-16 transition-colors duration-200 py-2"
      style={{ backgroundColor: c.bg, borderTop: `1px solid ${c.border}` }}
    >
      <div className="gr-container-wide py-10">
        <div className="grid gap-8 md:grid-cols-3">

          {/* Brand */}
          <div>
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="inline-block mb-3 font-bold text-base transition-colors"
              style={{ fontFamily: 'Georgia, serif', color: c.text, textDecoration: 'none', cursor: 'pointer' }}
            >
              Yatheesh Konduru
            </a>
            <p className="text-sm leading-relaxed" style={{ color: c.muted }}>
              UI Architect &amp; Principal Frontend Engineer.<br />
              Building enterprise-grade frontend systems.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: c.text, fontFamily: 'Lato, sans-serif' }}
            >
              Pages
            </h3>
            <ul className="space-y-1.5">
              {[
                { label: 'Home',      to: '/'          },
                { label: 'Expertise', to: '/expertise' },
                { label: 'Projects',  to: '/projects'  },
                { label: 'Blog',      to: '/blog'      },
                { label: 'Resume',    to: '/resume'    },
                { label: 'Contact',   to: '/contact'   },
              ].map((link) => (
                <li key={link.to}>
                  <a
                    href={link.to}
                    onClick={(e) => handleNavClick(e, link.to)}
                    className="text-sm transition-colors hover:underline"
                    style={{ color: c.text, textDecoration: 'none', cursor: 'pointer' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: c.text, fontFamily: 'Lato, sans-serif' }}
            >
              Connect
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href="https://www.linkedin.com/in/yatheeshkonduru/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm transition-colors hover:underline"
                style={{ color: c.text, textDecoration: 'none' }}
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
              <a
                href="mailto:yatheesh.konduru@outlook.com"
                className="flex items-center gap-2 text-sm transition-colors hover:underline"
                style={{ color: c.text, textDecoration: 'none' }}
              >
                <Mail size={14} />
                yatheesh.konduru@outlook.com
              </a>
              <a
                href="/Yatheesh_Konduru_Resume.pdf"
                download
                className="text-sm transition-colors hover:underline"
                style={{ color: c.text, textDecoration: 'none' }}
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs"
          style={{ borderTop: `1px solid ${c.border}`, color: c.muted }}
        >
          <span>© {year} Yatheesh Konduru. All rights reserved.</span>
          <span>UI Architect · Principal Frontend Engineer</span>
        </div>
      </div>
    </footer>
  )
}
