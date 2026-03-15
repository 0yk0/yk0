import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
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
    <section className="container mx-auto px-4 py-20 bg-[var(--bg-secondary)] bg-opacity-50" aria-labelledby="expertise-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 id="expertise-heading" className="text-4xl font-bold text-[var(--text-primary)] mb-4">
          Areas of Expertise
        </h2>
        <p className="text-[var(--text-secondary)] mb-12 max-w-3xl text-lg">
          Specialized in solving complex frontend challenges that require deep technical knowledge 
          and architectural thinking.
        </p>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {expertise.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card>
                  <figure className="mb-4">
                    <Icon size={32} className="text-[var(--accent)]" aria-hidden="true" />
                  </figure>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </motion.li>
            )
          })}
        </ul>

        <motion.aside
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 p-8 border border-[var(--border)] rounded-lg bg-[var(--bg-primary)]"
          aria-labelledby="approach-heading"
        >
          <h3 id="approach-heading" className="text-2xl font-bold text-[var(--text-primary)] mb-4">
            My Approach
          </h3>
          <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
            <p>
              I lead frontend architecture decisions <span className="text-[var(--text-primary)] font-semibold">end-to-end</span>: 
              from requirements discovery with stakeholders and users, to high-level architectural design, 
              to hands-on implementation, testing, and CI/CD automation.
            </p>
            <p>
              I regularly collaborate with product, UX, backend, and platform teams to ensure frontend 
              systems are <span className="text-[var(--text-primary)] font-semibold">robust, maintainable, and future-ready</span>.
            </p>
            <p>
              Beyond technical execution, I enjoy <span className="text-[var(--text-primary)] font-semibold">mentoring teams</span> and 
              fostering a culture where frontend architecture and system thinking are first-class concerns.
            </p>
          </div>
        </motion.aside>
      </motion.div>
    </section>
  )
}
