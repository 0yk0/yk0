import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../../types/blog'
import { PageBreadcrumb } from '../ui/PageBreadcrumb.tsx'

const projects: Project[] = [
  {
    id: '0',
    name: 'AI EYE Inspector',
    summary: 'Built a browser extension that makes AI crawler visibility and accessibility signals inspectable in a few seconds.',
    role: 'Founder / Frontend Architect',
    context: 'Created as a practical tool for understanding how LLM agents, semantic structure, and assistive technologies interpret real production pages.',
    challenge: 'The product needed to turn invisible page semantics into something instant, useful, and understandable for engineers, SEO teams, and accessibility reviewers.',
    architecture: 'Designed an extension workflow that inspects DOM structure, extracts semantic signals, and presents them through a focused audit UI with AI-assisted interpretation paths.',
    impact: [
      'Turns semantic and accessibility audits into a one-click workflow',
      'Makes AI-readiness easier to explain to non-specialist stakeholders',
      'Combines inspection, explanation, and visual feedback in one surface',
    ],
    tech: ['Browser Extension', 'JavaScript', 'OpenAI API', 'Ollama', 'Accessibility'],
    link: 'https://aieye.yk0.in/',
  },
  {
    id: '1',
    name: 'Enterprise Hybrid Desktop Application',
    summary: 'Architected a React + Electron platform for field engineers operating in disconnected and security-constrained environments.',
    role: 'UI Architect / Principal Frontend Engineer',
    context: 'The application supported field workflows where network access could be unreliable for long periods and sessions often remained open for extended operational windows.',
    challenge: 'The system had to stay reliable offline, handle large local datasets, and resolve synchronization conflicts without compromising user trust.',
    architecture: 'Defined an offline-first frontend architecture using React, Electron, IndexedDB, and structured sync flows with local persistence, recovery patterns, and conflict resolution safeguards.',
    impact: [
      'Supported 10K+ active users in real operating conditions',
      'Improved resilience for offline and long-running field sessions',
      'Reduced failure risk through explicit sync and recovery patterns',
    ],
    tech: ['React', 'Electron', 'TypeScript', 'IndexedDB', 'Redux'],
  },
  {
    id: '2',
    name: 'Micro-frontend Architecture Migration',
    summary: 'Led the breakup of a large React monolith into a modular micro-frontend platform with clearer ownership boundaries.',
    role: 'Frontend Architecture Lead',
    context: 'The existing product had grown into a tightly coupled application that slowed releases, made ownership fuzzy, and increased coordination cost across teams.',
    challenge: 'The migration needed to improve delivery speed without fragmenting user experience or creating dependency chaos across independently shipped modules.',
    architecture: 'Defined module boundaries, shared dependency rules, and deployment conventions around Module Federation so teams could ship independently while preserving a coherent shell experience.',
    impact: [
      'Reduced build times by 60%',
      'Improved team autonomy with clearer domain ownership',
      'Created a more scalable release model for multi-team development',
    ],
    tech: ['Module Federation', 'React', 'Webpack', 'Nx', 'TypeScript'],
  },
  {
    id: '3',
    name: 'Enterprise Design System',
    summary: 'Established a governed design system for multi-team product development with strong accessibility and delivery standards.',
    role: 'Design System Architect',
    context: 'Multiple teams were building overlapping UI patterns with inconsistent accessibility, duplicated effort, and uneven implementation quality.',
    challenge: 'The design system needed to be more than a component library; it had to create trust, adoption, and a practical governance model teams would actually use.',
    architecture: 'Built a reusable component foundation, documentation workflow, testing strategy, and versioning model that aligned design, engineering, and release governance.',
    impact: [
      'Standardized 100+ reusable components',
      'Raised accessibility expectations to WCAG 2.1 AA targets',
      'Improved consistency and reduced repeated UI implementation work',
    ],
    tech: ['React', 'Storybook', 'TypeScript', 'Tailwind CSS', 'Chromatic'],
  },
  {
    id: '4',
    name: 'Real-time Data Visualization Platform',
    summary: 'Built a high-performance visualization experience for large datasets and near-real-time analysis workflows.',
    role: 'Principal Frontend Engineer',
    context: 'Users needed to explore dense operational data quickly without waiting on sluggish rendering or losing context during live updates.',
    challenge: 'Traditional rendering approaches could not maintain responsiveness once datasets and interaction complexity crossed production scale.',
    architecture: 'Combined React orchestration with Canvas rendering, worker-based computation, and virtualization patterns to keep interactions responsive under heavy data load.',
    impact: [
      'Handled 100K+ data points with sub-second rendering targets',
      'Kept analytical workflows usable during live data updates',
      'Separated compute-heavy work from the main UI thread',
    ],
    tech: ['React', 'D3.js', 'Canvas API', 'Web Workers', 'WebSocket'],
  },
  {
    id: '5',
    name: 'GenAI Design-to-Code Tool',
    summary: 'Developed an internal accelerator that turned design inputs into production-aligned React code faster.',
    role: 'Frontend Innovation Lead',
    context: 'Component delivery was slowed by repetitive implementation work, especially when teams needed to translate approved design patterns into working code quickly.',
    challenge: 'The tool needed to speed up generation while still respecting engineering standards, component architecture, and the existing design system.',
    architecture: 'Integrated LLM-based generation with design tokens, AST-informed output shaping, and design-system-aware constraints to produce more usable React component scaffolds.',
    impact: [
      'Reduced component development time by 40%',
      'Improved consistency between design intent and implementation output',
      'Created a practical path for GenAI inside normal frontend workflows',
    ],
    tech: ['React', 'OpenAI API', 'TypeScript', 'AST Parsing', 'Figma API'],
  },
  {
    id: '6',
    name: 'Frontend Performance Framework',
    summary: 'Created a performance governance layer that made budgets, regressions, and user-impact metrics visible during delivery.',
    role: 'Frontend Platform Lead',
    context: 'Performance problems were surfacing late, often after release, with limited consistency across teams in how regressions were measured or prevented.',
    challenge: 'The solution needed to turn performance from a one-time audit into an engineering system that could guide daily decisions.',
    architecture: 'Connected real-user metrics, Lighthouse budgets, bundle analysis, and CI checks into a repeatable framework for measuring and enforcing frontend performance standards.',
    impact: [
      'Reduced initial load time by 45%',
      'Made regressions easier to catch before release',
      'Embedded performance thinking into the delivery workflow',
    ],
    tech: ['React', 'Lighthouse', 'Web Vitals', 'Bundle Analyzer', 'CI/CD'],
  },
]

export function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Projects' }]} />

      <div className="gr-container py-12 md:py-16">
        <h1
          id="projects-heading"
          className="mb-2 text-3xl md:text-4xl font-bold"
          style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
        >
          Projects
        </h1>
        <p className="mb-10 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)', maxWidth: '60ch' }}>
          Framed around the problems being solved, the architectural decisions that mattered, and the measurable
          outcomes that made the work valuable.
        </p>

        <ul className="space-y-8" role="list">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.03 }}
            >
              <article
                className="rounded overflow-hidden"
                style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
              >
                {/* Card header */}
                <div
                  className="px-6 py-5 flex flex-col gap-2 md:flex-row md:items-start md:justify-between"
                  style={{ backgroundColor: 'var(--gr-cream-dark)', borderBottom: '1px solid var(--gr-tan)' }}
                >
                  <div>
                    <p
                      className="mb-1 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: 'var(--gr-mocha)' }}
                    >
                      {project.role}
                    </p>
                    <h2
                      className="text-xl font-bold"
                      style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
                    >
                      {project.name}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
                      {project.summary}
                    </p>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium self-start"
                      style={{ color: 'var(--gr-link)', textDecoration: 'none', whiteSpace: 'nowrap' }}
                    >
                      Live Project <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {/* Card body */}
                <div className="px-6 py-6 grid gap-6 md:grid-cols-[1fr_220px]">
                  <div className="space-y-4">
                    {[
                      { label: 'Context', text: project.context },
                      { label: 'Challenge', text: project.challenge },
                      { label: 'Architecture', text: project.architecture },
                    ].map(({ label, text }) => (
                      <div key={label}>
                        <p
                          className="mb-1 text-xs font-semibold uppercase tracking-wider"
                          style={{ color: 'var(--gr-mocha)' }}
                        >
                          {label}
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
                          {text}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div
                      className="p-5 rounded mb-5"
                      style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
                    >
                      <p
                        className="mb-2 text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--gr-mocha)' }}
                      >
                        Impact
                      </p>
                      <ul className="space-y-1.5">
                        {project.impact.map((item) => (
                          <li
                            key={item}
                            className="text-xs leading-relaxed flex gap-1.5"
                            style={{ color: 'var(--gr-brown-mid)' }}
                          >
                            <span style={{ color: 'var(--gr-green)', flexShrink: 0 }}>✓</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p
                        className="mb-2 text-xs font-semibold uppercase tracking-wider"
                        style={{ color: 'var(--gr-mocha)' }}
                      >
                        Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span key={tech} className="gr-tag">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
