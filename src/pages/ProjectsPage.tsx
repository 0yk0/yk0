import { Projects } from '../components/sections/Projects'
import { SEO } from '../components/seo/SEO'

export function ProjectsPage() {
  return (
    <>
      <SEO 
        title="Projects - Yatheesh Konduru | Architecture & Delivery"
        description="Enterprise-scale projects framed around the architectural decisions owned, the teams led, and the outcomes delivered — offline-first platforms, micro-frontend migrations, design systems, and data visualization at scale."
      />
      <Projects />
    </>
  )
}
