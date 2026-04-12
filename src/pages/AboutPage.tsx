import { Hero } from '../components/sections/Hero'
import { SEO } from '../components/seo/SEO'

export function AboutPage() {
  return (
    <>
      <SEO 
        title="About - Yatheesh Konduru | UI Architect & Principal Frontend Engineer"
        description="UI Architect specializing in enterprise-grade frontend systems, React + Electron applications, micro-frontends, and design systems. 10+ years building scalable web applications."
      />
      <Hero />
    </>
  )
}
