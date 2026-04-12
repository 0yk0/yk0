import { Expertise } from '../components/sections/Expertise'
import { SEO } from '../components/seo/SEO'

export function ExpertisePage() {
  return (
    <>
      <SEO 
        title="Expertise - Yatheesh Konduru | UI Architecture & Frontend Systems"
        description="Core expertise in UI architecture, offline-first applications, design systems, frontend performance, and GenAI-assisted engineering."
      />
      <Expertise />
    </>
  )
}
