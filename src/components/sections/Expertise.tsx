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
    title: 'Architecture Ownership & Technical Direction',
    description: 'Owning system boundaries, technology choices, and technical direction across teams that ship together',
    color: 'var(--pencil-yellow)',
    bgColor: 'var(--pencil-yellow-bg)',
  },
  {
    icon: Cloud,
    title: 'Offline-first & Hybrid Applications',
    description: 'Building resilient desktop and web applications that work seamlessly offline and in disconnected environments',
    color: 'var(--pencil-blue)',
    bgColor: 'var(--pencil-blue-bg)',
  },
  {
    icon: Palette,
    title: 'Design Systems & Component Governance',
    description: 'Establishing scalable design systems with strong governance models and reusable component libraries',
    color: 'var(--pencil-pink)',
    bgColor: 'var(--pencil-pink-bg)',
  },
  {
    icon: TrendingUp,
    title: 'Frontend Performance at Scale',
    description: 'Optimizing large-scale data visualization, handling high data volumes, and maintaining performance budgets',
    color: 'var(--pencil-green)',
    bgColor: 'var(--pencil-green-bg)',
  },
  {
    icon: Shield,
    title: 'Enterprise UX & Accessibility',
    description: 'Long-running app stability, strict security requirements, and enterprise-grade user experiences',
    color: 'var(--pencil-purple)',
    bgColor: 'var(--pencil-purple-bg)',
  },
  {
    icon: Sparkles,
    title: 'GenAI-assisted Engineering',
    description: 'Exploring AI-powered tools for design-to-code workflows and developer productivity improvements',
    color: 'var(--pencil-orange)',
    bgColor: 'var(--pencil-orange-bg)',
  }
]

const principles = [
  {
    title: 'Architecture is a constraint, not a diagram',
    body: 'The decisions worth writing down are the ones a team cannot cheaply reverse — where boundaries, ownership, and data live. Which state library we pick is a detail; who owns which domain is not.',
  },
  {
    title: 'Optimise for the next two teams, not the next two sprints',
    body: 'A decision that only works for one team’s timeline becomes somebody else’s migration. Design-system governance was shaped around the teams joining next quarter, not the ones already shipping.',
  },
  {
    title: 'Every abstraction has to pay rent',
    body: 'Shared layers earn their keep in coordination cost or they should not exist. Micro-frontends stayed only where teams genuinely deployed on their own schedule.',
  },
  {
    title: 'Design for the failure mode, not the happy path',
    body: 'Unreliable networks, partial data, and sessions that stay open for a whole shift are the normal case in enterprise work. Offline sync is defined by what happens during a conflict, not during a clean sync.',
  },
  {
    title: 'Leave the team able to run it without me',
    body: 'If the architecture only works while I am in the room, it is not architecture. Decision records, ownership docs, and review habits that outlast the project are part of the deliverable.',
  },
]

const tradeoffs = [
  {
    when: 'Ownership is fuzzy and releases are coupled',
    choice: 'Micro-frontends with Module Federation',
    because: 'Independent deploys are worth the shared-dependency discipline.',
  },
  {
    when: 'Connectivity is unreliable for hours at a time',
    choice: 'Offline-first with local persistence',
    because: 'Availability beats freshness when the user cannot retry.',
  },
  {
    when: 'Many teams ship UI to the same standards',
    choice: 'A governed design system',
    because: 'Consistency and accessibility beat per-team speed.',
  },
  {
    when: '100K+ points must stay interactive',
    choice: 'Canvas rendering with Web Workers',
    because: 'A predictable frame budget beats DOM convenience.',
  },
  {
    when: 'Regressions only surface after release',
    choice: 'Budgets enforced in CI',
    because: 'Prevention is cheaper than auditing.',
  },
]

const options = [
  {
    label: 'Thin client over a remote API',
    note: 'Cheapest to build, unusable the moment connectivity dropped.',
  },
  {
    label: 'Read-only local cache',
    note: 'Quick to ship, but it blocked the write-heavy workflows that justified the app.',
  },
  {
    label: 'Offline-first with local persistence and explicit sync',
    note: 'Resilient, but conflict resolution becomes a product problem rather than a technical one.',
  },
]

const bought = [
  'Teams kept working through outages instead of waiting for the network.',
  'The platform supported 10K+ active users in real operating conditions.',
  'Recovery stopped being an incident and became a defined state.',
]

const cost = [
  'Every new feature had to declare its offline behaviour up front.',
  'Conflict handling became permanent architecture, not a one-off fix.',
  'Sync logic had to be tested as a product surface, not just plumbing.',
]

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mb-1.5 text-xs uppercase tracking-wider"
      style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
    >
      {children}
    </p>
  )
}

export function Expertise() {
  return (
    <section aria-labelledby="expertise-heading">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--yellow mb-4">
            <Sparkles size={13} aria-hidden="true" />
            Architecture
          </div>

          <h1
            id="expertise-heading"
            className="mb-4 text-3xl md:text-4xl lg:text-5xl"
          >
            Architecture &amp; Engineering Leadership
          </h1>
          <p className="mb-12 text-base leading-relaxed" style={{ color: 'var(--ink-muted)', maxWidth: '60ch' }}>
            Architecture is the set of decisions a team has to live with. Here is where I own those
            decisions, how I make them, and what they cost.
          </p>
        </motion.div>

        {/* Capability cards */}
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-8 list-none p-0"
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
                className="gr-card p-6 flex flex-col gap-4"
              >
                <div
                  className="sketch-icon-tile h-12 w-12"
                  style={{ backgroundColor: item.bgColor }}
                >
                  <Icon size={22} style={{ color: item.color }} aria-hidden="true" />
                </div>
                <h3 className="text-base" style={{ color: 'var(--ink)' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                  {item.description}
                </p>
              </motion.li>
            )
          })}
        </motion.ul>

        {/* How I decide */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="gr-card p-8 md:p-10 mb-8"
        >
          <div className="sketch-badge sketch-badge--blue mb-3">Decision Making</div>
          <h2 className="text-2xl md:text-3xl mb-6">How I Decide</h2>
          <ol className="space-y-6 list-none p-0 m-0">
            {principles.map((principle, i) => (
              <li key={principle.title} className="flex items-start gap-4">
                <span
                  className="sketch-icon-tile h-8 w-8 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                  style={{
                    fontFamily: 'var(--font-hand)',
                    fontSize: 15,
                    lineHeight: 1,
                    color: 'var(--ink)',
                  }}
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-base mb-1">{principle.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                    {principle.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Tradeoff lens */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="gr-card p-8 md:p-10 mb-8"
        >
          <div className="sketch-badge sketch-badge--purple mb-3">Tradeoffs</div>
          <h2 className="text-2xl md:text-3xl mb-3">How I Choose Between Options</h2>

          <div className="arch-table">
            <table>
              <thead>
                <tr>
                  <th scope="col">When…</th>
                  <th scope="col">I choose</th>
                  <th scope="col">Because</th>
                </tr>
              </thead>
              <tbody>
                {tradeoffs.map((row) => (
                  <tr key={row.when}>
                    <td>{row.when}</td>
                    <td className="arch-table__choice">{row.choice}</td>
                    <td>{row.because}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Worked decision */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="gr-card p-8 md:p-10 mb-8"
        >
          <div className="sketch-badge sketch-badge--green mb-3">Worked Decision</div>
          <h2 className="text-2xl md:text-3xl mb-2">Offline-first, or always-online?</h2>
          <p className="text-sm mb-8" style={{ color: 'var(--ink-subtle)' }}>
            Field desktop platform · 15-engineer team
          </p>

          <div className="space-y-6">
            <div>
              <Eyebrow>Context</Eyebrow>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                A field-facing desktop app where engineers could be offline for hours and sessions
                stayed open for entire shifts. The network was the exception, not the assumption.
              </p>
            </div>

            <div>
              <Eyebrow>Options considered</Eyebrow>
              <ul className="space-y-3 list-none p-0">
                {options.map((option, i) => (
                  <li key={option.label} className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-subtle)' }}>
                      {String.fromCharCode(65 + i)}.
                    </span>{' '}
                    <strong style={{ color: 'var(--ink)' }}>{option.label}</strong> — {option.note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="gr-card-inset p-5 md:p-6">
              <Eyebrow>Decision</Eyebrow>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                Offline-first. React + Electron with a local datastore, sync rules defined per data
                type, and conflicts surfaced to the user instead of silently resolved.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <Eyebrow>What it bought</Eyebrow>
                <ul className="space-y-2 list-none p-0">
                  {bought.map((item) => (
                    <li key={item} className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                      <span aria-hidden="true" style={{ color: 'var(--pencil-green)' }}>+&nbsp;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <Eyebrow>What it cost</Eyebrow>
                <ul className="space-y-2 list-none p-0">
                  {cost.map((item) => (
                    <li key={item} className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                      <span aria-hidden="true" style={{ color: 'var(--pencil-red)' }}>−&nbsp;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Approach section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="gr-card p-8 md:p-10"
        >
          <div className="sketch-badge mb-3">Operating Style</div>
          <h2 className="text-2xl md:text-3xl mb-6">
            My Approach
          </h2>
          <div className="space-y-4 text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
            <p>
              I lead architecture decisions <strong style={{ color: 'var(--ink)' }}>end-to-end</strong>:
              from requirements discovery with stakeholders and users, to high-level design,
              to hands-on implementation, testing, and CI/CD automation.
            </p>
            <p>
              I work with product, UX, backend, and platform teams to keep systems
              <strong style={{ color: 'var(--ink)' }}> robust, maintainable, and future-ready</strong> — and I
              make the stack decisions that follow from that, then own them when they turn out to be
              wrong.
            </p>
            <p>
              Beyond technical execution, I mentor engineers and teams so that
              <strong style={{ color: 'var(--ink)' }}> architecture outlives the architect</strong> — the
              decisions stay legible long after the project ends.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
