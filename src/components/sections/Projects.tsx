import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../../types/blog'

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
      'Combines inspection, explanation, and visual feedback in one surface'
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
      'Reduced failure risk through explicit sync and recovery patterns'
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
      'Created a more scalable release model for multi-team development'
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
      'Improved consistency and reduced repeated UI implementation work'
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
      'Separated compute-heavy work from the main UI thread'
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
      'Created a practical path for GenAI inside normal frontend workflows'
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
      'Embedded performance thinking into the delivery workflow'
    ],
    tech: ['React', 'Lighthouse', 'Web Vitals', 'Bundle Analyzer', 'CI/CD'],
  }
]

export function Projects() {
  return (
    <section className="px-5 py-8 md:px-10 md:py-12" aria-labelledby="projects-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto"
      >
        <div className="mb-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:mb-8 md:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Selected Case Studies
          </p>
          <h2 id="projects-heading" className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Frontend systems built for scale, resilience, and long-term ownership
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-gray-300 md:text-base">
            These projects are framed around the problems being solved, the architectural decisions that mattered,
            and the measurable outcomes that made the work valuable.
          </p>
        </div>

        <ul className="space-y-4 md:space-y-5" role="list">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
            >
              <article className="overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] shadow-[0_18px_60px_rgba(0,0,0,0.24)] backdrop-blur-sm">
                <div className="border-b border-white/10 bg-white/[0.03] px-4 py-4 md:px-6">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-500">
                        {project.role}
                      </p>
                      <h3 className="text-lg font-semibold text-white sm:text-xl md:text-2xl">
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-300 md:text-base">
                        {project.summary}
                      </p>
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-200 transition-colors hover:border-sky-300/50 hover:bg-sky-400/15 hover:text-white md:self-start"
                        aria-label={`View ${project.name} project`}
                      >
                        Live Project <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 px-4 py-4 md:grid-cols-[minmax(0,1.25fr)_minmax(280px,0.85fr)] md:px-6 md:py-6">
                  <div className="space-y-4">
                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Context</p>
                      <p className="text-sm leading-7 text-gray-300">{project.context}</p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Challenge</p>
                      <p className="text-sm leading-7 text-gray-300">{project.challenge}</p>
                    </div>

                    <div>
                      <p className="mb-1 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Architecture Decisions</p>
                      <p className="text-sm leading-7 text-gray-300">{project.architecture}</p>
                    </div>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-white/10 bg-black/15 p-4 md:p-5">
                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Impact</p>
                      <ul className="space-y-2">
                        {project.impact.map((item) => (
                          <li key={item} className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-sm leading-6 text-gray-200">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">Stack</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech) => (
                          <span key={tech} className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium text-gray-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
