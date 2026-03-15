import { Hero } from '../components/sections/Hero'
import { Expertise } from '../components/sections/Expertise'
import { Projects } from '../components/sections/Projects'
import { Contact } from '../components/sections/Contact'
import { SEO } from '../components/seo/SEO'

export function Home() {
  return (
    <>
      <SEO 
        title="Yatheesh Konduru - UI Architect & Principal Frontend Engineer"
        description="UI Architect specializing in enterprise-grade frontend systems, React + Electron applications, micro-frontends, and design systems. 10+ years building scalable web applications."
      />
      <main>
        <Hero />
        <Expertise />
        <Projects />
        <Contact />
      </main>
    </>
  )
}
