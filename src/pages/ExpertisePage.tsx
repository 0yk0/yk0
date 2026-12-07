import { Expertise } from '../components/sections/Expertise'
import { SEO } from '../components/seo/SEO'

export function ExpertisePage() {
  return (
    <>
      <SEO 
        title="Architecture & Engineering Leadership - Yatheesh Konduru"
        description="How I make architecture decisions: principles, tradeoffs, and a worked offline-first decision from a 15-engineer enterprise platform. Architecture ownership, technical direction, design systems, and frontend performance at scale."
      />
      <Expertise />
    </>
  )
}
