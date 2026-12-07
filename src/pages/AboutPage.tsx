import { Hero } from '../components/sections/Hero'
import { HomeHighlights } from '../components/sections/HomeHighlights.tsx'
import { SEO } from '../components/seo/SEO'

export function AboutPage() {
  return (
    <>
      <SEO 
        title="About - Yatheesh Konduru | Software Architect & Principal Engineer"
        description="Software Architect and Principal Engineer with 15 years owning architecture, delivery, and technology-stack decisions for enterprise systems. Led 15-engineer teams on offline-first React + Electron platforms and large-scale data visualization."
      />
      <Hero />
      <HomeHighlights />
    </>
  )
}
