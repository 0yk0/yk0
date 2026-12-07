import { motion } from 'framer-motion'
import { ExternalLink, CheckCircle } from 'lucide-react'
import type { Project } from '../../types/blog'

const projects: Project[] = [
  {
    id: '0',
    name: 'One Man Shop',
    summary: 'Free, open-source offline POS for small shops. Go + React desktop app (Wails v3) with UPI QR payments, customer display, product management, sales reports, and auto backups.',
    role: 'Full-Stack Developer / Open Source',
    context: 'Built for a friend\'s small shop and made open source for everyone. A complete point-of-sale solution that works entirely offline with no server, no cloud, and no subscription.',
    challenge: 'Create a reliable offline-first POS system that handles UPI payments, supports dual-screen customer display, and provides business insights through sales reports — all without requiring internet connectivity.',
    architecture: 'Desktop app using Wails v3 (Go backend + React frontend). Embedded PocketBase (SQLite) for data persistence. WebSocket-based customer display on second screen. Nightly backup scheduler to user-chosen folders.',
    impact: [
      'Free and open-source alternative to subscription-based POS systems',
      'Works completely offline — no internet required for core functionality',
      'Supports UPI payments via QR codes for Indian market',
      'Dual-screen capability for customer-facing displays',
      '181 tests across frontend and backend for reliability',
    ],
    tech: ['Go', 'React', 'Wails v3', 'PocketBase', 'Tailwind CSS', 'DaisyUI', 'TypeScript'],
    link: 'https://one-man-shop.vercel.app',
  },
  {
    id: '1',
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
    id: '2',
    name: 'Enterprise Hybrid Desktop Application',
    summary: 'Architected a React + Electron platform for field engineers operating in disconnected and security-constrained environments.',
    role: 'Solution Architect',
    scope: '15-engineer team · full ownership · 10K+ active users · disconnected environments',
    decision: 'Chose an offline-first React + Electron architecture with local persistence and explicit sync and conflict-resolution rules over a thin-client model, so the app stayed usable through long sessions on unreliable networks.',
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
    id: '3',
    name: 'Micro-frontend Architecture Migration',
    summary: 'Led the breakup of a large React monolith into a modular micro-frontend platform with clearer ownership boundaries.',
    role: 'Architecture Lead',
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
    id: '4',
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
    id: '5',
    name: 'Real-time Data Visualization Platform',
    summary: 'Built a high-performance visualization experience for large datasets and near-real-time analysis workflows.',
    role: 'Principal Engineer / Architecture Lead',
    scope: '15-engineer team · full ownership · 100K+ data points · live updates',
    decision: 'Split rendering from computation — Canvas for drawing, Web Workers for the heavy lifting, virtualization for interaction — instead of routing everything through React state and the DOM.',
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
    id: '6',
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
    id: '7',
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

const badgeStyles = [
  'sketch-badge--yellow',
  'sketch-badge--blue',
  'sketch-badge--green',
  'sketch-badge--pink',
  'sketch-badge--purple',
  'sketch-badge--orange',
  'sketch-badge--red',
]

const tagColors = ['gr-tag-yellow', 'gr-tag-blue', 'gr-tag-green', 'gr-tag-pink', 'gr-tag-purple', 'gr-tag-orange', 'gr-tag-red']

export function Projects() {
  return (
    <section aria-labelledby="projects-heading">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--blue mb-4">Portfolio</div>

          <h1
            id="projects-heading"
            className="mb-4 text-3xl md:text-4xl lg:text-5xl"
          >
            Projects
          </h1>
          <p className="mb-12 text-base leading-relaxed" style={{ color: 'var(--ink-muted)', maxWidth: '60ch' }}>
            Framed around the problems being solved, the architectural decisions that mattered, and the measurable
            outcomes that made the work valuable. The decisions are mine; the figures are program outcomes
            delivered by the teams I led.
          </p>
        </motion.div>

        <ul className="space-y-8 list-none p-0" role="list">
          {projects.map((project, index) => {
            const badgeClass = badgeStyles[index % badgeStyles.length]
            const techTagClass = tagColors[index % tagColors.length]
            return (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
              >
                <article className="gr-card">
                  {/* Card header */}
                  <div className="px-6 md:px-8 py-6 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div className="flex-1">
                      {/* Role badge */}
                      <span className={`sketch-badge ${badgeClass} mb-3`}>
                        {project.role}
                      </span>

                      <h2 className="text-xl md:text-2xl mb-2">
                        {project.name}
                      </h2>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                        {project.summary}
                      </p>
                      {project.scope && (
                        <p
                          className="mt-2.5 text-xs"
                          style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                        >
                          {project.scope}
                        </p>
                      )}
                    </div>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gr-btn gr-btn-primary gr-btn--sm self-start"
                        style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
                      >
                        {project.link.includes('github.com') ? 'View on GitHub' : 'Live Project'}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  {/* Card body */}
                  <div className="px-6 md:px-8 pb-6 md:pb-8 grid gap-6 md:grid-cols-[1fr_240px]">
                    <div className="space-y-5">
                      {project.decision && (
                        <div className="gr-card-inset p-4 md:p-5">
                          <p
                            className="mb-1.5 text-xs uppercase tracking-wider"
                            style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                          >
                            <span className="marker">Decision I owned</span>
                          </p>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                            {project.decision}
                          </p>
                        </div>
                      )}

                      {[
                        { label: 'Context', text: project.context },
                        { label: 'Challenge', text: project.challenge },
                        { label: 'Architecture', text: project.architecture },
                      ].map(({ label, text }) => (
                        <div key={label}>
                          <p
                            className="mb-1.5 text-xs uppercase tracking-wider"
                            style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                          >
                            {label}
                          </p>
                          <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                            {text}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-5">
                      {/* Impact */}
                      <div className="gr-card-inset p-5">
                        <p
                          className="mb-3 text-xs uppercase tracking-wider"
                          style={{ color: 'var(--pencil-green)', fontFamily: 'var(--font-mono)' }}
                        >
                          {project.scope ? 'Program Impact' : 'Impact'}
                        </p>
                        <ul className="space-y-2 list-none p-0">
                          {project.impact.map((item) => (
                            <li
                              key={item}
                              className="text-xs leading-relaxed flex gap-2"
                              style={{ color: 'var(--ink-soft)' }}
                            >
                              <CheckCircle size={14} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--pencil-green)' }} aria-hidden="true" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech stack */}
                      <div>
                        <p
                          className="mb-2 text-xs uppercase tracking-wider"
                          style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                        >
                          Stack
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tech.map((tech) => (
                            <span key={tech} className={`gr-tag ${techTagClass}`}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
