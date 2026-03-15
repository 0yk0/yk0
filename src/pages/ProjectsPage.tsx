import { motion } from 'framer-motion'
import { Projects } from '../components/sections/Projects'
import { SEO } from '../components/seo/SEO'

export function ProjectsPage() {
  return (
    <>
      <SEO 
        title="Projects"
        description="A showcase of my recent projects and work"
      />
      <main>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Projects />
        </motion.div>
      </main>
    </>
  )
}
