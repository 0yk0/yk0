import { Projects } from '../components/sections/Projects'
import { SEO } from '../components/seo/SEO'

export function ProjectsPage() {
  return (
    <>
      <SEO 
        title="Projects - Yatheesh Konduru | Featured Work"
        description="A showcase of enterprise-scale projects showcasing UI architecture, system design, and solutions to complex frontend challenges."
      />
      <Projects />
    </>
  )
}
