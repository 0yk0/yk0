import { motion } from 'framer-motion'
import {
  Layers,
  Cloud,
  Palette,
  TrendingUp,
  Shield,
  Sparkles
} from 'lucide-react'

const expertise = [
  {
    icon: Layers,
    title: 'UI Architecture & System Design',
    description: 'React, Electron, Micro-frontends, and modular UI architectures that scale with your organization',
    color: '#F5C542',
    bgColor: '#FEF3C7',
    borderColor: '#F5C542',
  },
  {
    icon: Cloud,
    title: 'Offline-first & Hybrid Applications',
    description: 'Building resilient desktop and web applications that work seamlessly offline and in disconnected environments',
    color: '#2563EB',
    bgColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  {
    icon: Palette,
    title: 'Design Systems & Component Governance',
    description: 'Establishing scalable design systems with strong governance models and reusable component libraries',
    color: '#EC4899',
    bgColor: '#FCE7F3',
    borderColor: '#EC4899',
  },
  {
    icon: TrendingUp,
    title: 'Frontend Performance at Scale',
    description: 'Optimizing large-scale data visualization, handling high data volumes, and maintaining performance budgets',
    color: '#10B981',
    bgColor: '#D1FAE5',
    borderColor: '#10B981',
  },
  {
    icon: Shield,
    title: 'Enterprise UX & Accessibility',
    description: 'Long-running app stability, strict security requirements, and enterprise-grade user experiences',
    color: '#8B5CF6',
    bgColor: '#EDE9FE',
    borderColor: '#8B5CF6',
  },
  {
    icon: Sparkles,
    title: 'GenAI-assisted Engineering',
    description: 'Exploring AI-powered tools for design-to-code workflows and developer productivity improvements',
    color: '#F97316',
    bgColor: '#FFEDD5',
    borderColor: '#F97316',
  }
]

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#FEF3C7', color: '#92400e', border: '1px solid #F5C542' }}
          >
            <Sparkles size={13} />
            Expertise
          </div>

          <h1
            id="expertise-heading"
            className="mb-3 text-3xl md:text-4xl lg:text-5xl font-extrabold"
            style={{ color: 'var(--text)' }}
          >
            Core Expertise
          </h1>
          <p className="mb-12 text-base leading-relaxed" style={{ color: 'var(--text-muted)', maxWidth: '60ch' }}>
            Focused on frontend architecture where reliability, scale, usability, and long-term
            maintainability matter just as much as shipping speed.
          </p>
        </motion.div>

        {/* Capability cards */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 mb-12"
          role="list"
        >
          {expertise.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="gr-card p-6 flex flex-col gap-4 hover:shadow-lg transition-all"
                style={{ borderTop: `3px solid ${item.borderColor}` }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <Icon size={22} style={{ color: item.color }} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold" style={{ color: 'var(--text)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {item.description}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>

        {/* Approach section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="gr-card p-8 md:p-10"
          style={{ borderLeft: '4px solid #F5C542' }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ backgroundColor: '#FEF3C7', color: '#92400e', border: '1px solid #F5C542' }}
          >
            Operating Style
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold mb-6" style={{ color: 'var(--text)' }}>
            My Approach
          </h2>
          <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--text-body)' }}>
            <p>
              I lead frontend architecture decisions <strong style={{ color: 'var(--text)' }}>end-to-end</strong>:
              from requirements discovery with stakeholders and users, to high-level architectural design,
              to hands-on implementation, testing, and CI/CD automation.
            </p>
            <p>
              I regularly collaborate with product, UX, backend, and platform teams to ensure frontend
              systems are <strong style={{ color: 'var(--text)' }}>robust, maintainable, and future-ready</strong>.
            </p>
            <p>
              Beyond technical execution, I enjoy <strong style={{ color: 'var(--text)' }}>mentoring teams</strong> and
              fostering a culture where frontend architecture and system thinking are first-class concerns.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
