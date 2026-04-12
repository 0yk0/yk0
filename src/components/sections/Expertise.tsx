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
    <section className="px-5 py-8 md:px-10 md:py-12" aria-labelledby="expertise-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 md:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Capability Map
          </p>
          <h2 id="expertise-heading" className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Core Expertise
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-300 md:text-base">
            Focused on frontend architecture where reliability, scale, usability, and long-term maintainability matter just as much as shipping speed.
          </p>
        </div>

        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" role="list">
          {expertise.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.li
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
              >
                <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-200 hover:border-white/18 hover:bg-white/[0.06]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10">
                    <Icon size={24} className="text-sky-300" aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </motion.li>
            )
          })}
        </ul>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-6 md:mt-10 md:p-8"
        >
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Operating Style
          </p>
          <h3 className="mb-4 text-2xl font-semibold text-white">
            My Approach
          </h3>
          <div className="space-y-4 text-sm leading-7 text-gray-300 md:text-base">
            <p>
              I lead frontend architecture decisions <span className="text-white">end-to-end</span>: 
              from requirements discovery with stakeholders and users, to high-level architectural design, 
              to hands-on implementation, testing, and CI/CD automation.
            </p>
            <p>
              I regularly collaborate with product, UX, backend, and platform teams to ensure frontend 
              systems are <span className="text-white">robust, maintainable, and future-ready</span>.
            </p>
            <p>
              Beyond technical execution, I enjoy <span className="text-white">mentoring teams</span> and 
              fostering a culture where frontend architecture and system thinking are first-class concerns.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
