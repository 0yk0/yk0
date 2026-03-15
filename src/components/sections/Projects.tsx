import { motion } from 'framer-motion'
import { Card } from '../ui/Card'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../../types/blog'

const projects: Project[] = [
  {
    id: '0',
    name: 'AI EYE Inspector',
    description: 'A browser extension that reveals how AI crawlers, LLMs, and screen readers interpret any webpage. Visualises semantic structure, heading hierarchy, and accessibility signals with one click. Supports OpenAI, Ollama, and a built-in offline heuristic — no API key required. Zero telemetry, fully local.',
    tech: ['Browser Extension', 'JavaScript', 'OpenAI API', 'Ollama', 'Accessibility', 'Semantic HTML'],
    link: 'https://aieye.yk0.in/',
  },
  {
    id: '1',
    name: 'Enterprise Hybrid Desktop Application',
    description: 'Architected and built a React + Electron desktop application for field engineers working in offline environments. Implemented offline-first data sync, IndexedDB storage, and conflict resolution strategies supporting 10K+ active users.',
    tech: ['React', 'Electron', 'TypeScript', 'IndexedDB', 'Redux'],
  },
  {
    id: '2',
    name: 'Micro-frontend Architecture Migration',
    description: 'Led the architectural transition from monolithic React app to micro-frontend architecture. Defined module boundaries, shared dependencies, and deployment strategies that reduced build times by 60% and improved team autonomy.',
    tech: ['Module Federation', 'React', 'Webpack', 'Nx', 'TypeScript'],
  },
  {
    id: '3',
    name: 'Enterprise Design System',
    description: 'Established a comprehensive design system with 100+ components, accessibility standards (WCAG 2.1 AA), and governance model. Created tooling for automated component testing, documentation, and versioning across multiple product teams.',
    tech: ['React', 'Storybook', 'TypeScript', 'Tailwind CSS', 'Chromatic'],
  },
  {
    id: '4',
    name: 'Real-time Data Visualization Platform',
    description: 'Built a high-performance data visualization platform handling 100K+ data points with sub-second render times. Implemented virtual scrolling, web workers for computation, and Canvas-based rendering for complex charts.',
    tech: ['React', 'D3.js', 'Canvas API', 'Web Workers', 'WebSocket'],
  },
  {
    id: '5',
    name: 'GenAI Design-to-Code Tool',
    description: 'Developed an internal tool leveraging LLMs to convert design mockups into production-ready React components. Integrated with existing design system, reducing component development time by 40% while maintaining code quality standards.',
    tech: ['React', 'OpenAI API', 'TypeScript', 'AST Parsing', 'Figma API'],
  },
  {
    id: '6',
    name: 'Frontend Performance Framework',
    description: 'Designed and implemented a comprehensive performance monitoring framework with automated budgets, real-user metrics (RUM), and CI/CD integration. Reduced initial load time by 45% and improved Core Web Vitals across all products.',
    tech: ['React', 'Lighthouse', 'Web Vitals', 'Bundle Analyzer', 'CI/CD'],
  }
]

export function Projects() {
  return (
    <section className="container mx-auto px-4 py-20" aria-labelledby="projects-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 id="projects-heading" className="text-4xl font-bold text-[var(--text-primary)] mb-4">
          Featured Projects
        </h2>
        <p className="text-[var(--text-secondary)] mb-12 max-w-3xl text-lg">
          A selection of enterprise-scale projects showcasing UI architecture, system design, 
          and solutions to complex frontend challenges.
        </p>

        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {projects.map((project, index) => (
            <motion.li
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <article>
                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3">
                    {project.name}
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  {project.tech && (
                    <ul className="flex flex-wrap gap-2 mb-4" role="list" aria-label="Technologies used">
                      {project.tech.map((tech) => (
                        <li key={tech}>
                          <span className="text-xs px-2 py-1 bg-[var(--accent)] bg-opacity-20 text-[var(--text-primary)] rounded">
                            {tech}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                      aria-label={`View ${project.name} project`}
                    >
                      View Project <ExternalLink size={16} className="ml-1" aria-hidden="true" />
                    </a>
                  )}
                </article>
              </Card>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </section>
  )
}
