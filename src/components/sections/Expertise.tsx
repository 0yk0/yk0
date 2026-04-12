import { motion } from 'framer-motion'
import {
  Layers,
  Cloud,
  Palette,
  TrendingUp,
  Shield,
  Sparkles
} from 'lucide-react'
import { PageBreadcrumb } from '../ui/PageBreadcrumb.tsx'

const expertise = [
  {
    icon: Layers,
    title: 'UI Architecture & System Design',
    description: 'React, Electron, Micro-frontends, and modular UI architectures that scale with your organization'
  },
  {
    icon: Cloud,
    title: 'Offline-first & Hybrid Applications',
    description: 'Building resilient desktop and web applications that work seamlessly offline and in disconnected environments'
  },
  {
    icon: Palette,
    title: 'Design Systems & Component Governance',
    description: 'Establishing scalable design systems with strong governance models and reusable component libraries'
  },
  {
    icon: TrendingUp,
    title: 'Frontend Performance at Scale',
    description: 'Optimizing large-scale data visualization, handling high data volumes, and maintaining performance budgets'
  },
  {
    icon: Shield,
    title: 'Enterprise UX & Accessibility',
    description: 'Long-running app stability, strict security requirements, and enterprise-grade user experiences'
  },
  {
    icon: Sparkles,
    title: 'GenAI-assisted Engineering',
    description: 'Exploring AI-powered tools for design-to-code workflows and developer productivity improvements'
  }
]

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading">
      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Expertise' }]} />

      <div className="gr-container py-12 md:py-16">
        <h1
          id="expertise-heading"
          className="mb-2 text-3xl md:text-4xl font-bold"
          style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
        >
          Core Expertise
        </h1>
        <p className="mb-10 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)', maxWidth: '60ch' }}>
          Focused on frontend architecture where reliability, scale, usability, and long-term
          maintainability matter just as much as shipping speed.
        </p>

        {/* Capability cards */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 mb-10"
          role="list"
        >
          {expertise.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="gr-card p-6 flex flex-col gap-3 hover:shadow-md transition-shadow"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--gr-green)] text-white">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-[var(--gr-brown)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--gr-brown-light)]">
                  {item.description}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>

        {/* Approach section */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="gr-card p-8 border-l-4 border-[var(--gr-amber)]"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--gr-mocha)] mb-2">
            Operating Style
          </p>
          <h2 className="text-2xl font-bold text-[var(--gr-brown)] mb-5">
            My Approach
          </h2>
          <div className="space-y-4 text-sm md:text-base leading-relaxed text-[var(--gr-brown-light)]">
            <p>
              I lead frontend architecture decisions <strong className="text-[var(--gr-brown)]">end-to-end</strong>:
              from requirements discovery with stakeholders and users, to high-level architectural design,
              to hands-on implementation, testing, and CI/CD automation.
            </p>
            <p>
              I regularly collaborate with product, UX, backend, and platform teams to ensure frontend
              systems are <strong className="text-[var(--gr-brown)]">robust, maintainable, and future-ready</strong>.
            </p>
            <p>
              Beyond technical execution, I enjoy <strong className="text-[var(--gr-brown)]">mentoring teams</strong> and
              fostering a culture where frontend architecture and system thinking are first-class concerns.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
