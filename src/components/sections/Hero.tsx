import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { ArrowRight, Linkedin } from 'lucide-react'
import profilePhoto from '../../assets/yatheesh_profile_photo.jpeg'

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-20 md:py-32" aria-label="Hero introduction">
      <article className="max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row items-center md:items-start gap-12"
        >
          {/* Profile Picture - Modern Sleek Design */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1] // Custom easing for smooth motion
            }}
            className="flex-shrink-0 perspective-1000"
            aria-label="Profile picture of Yatheesh Konduru"
          >
            <div className="relative group">
              {/* Animated gradient ring */}
              <motion.div 
                className="absolute -inset-2 bg-gradient-to-r from-[var(--accent)] via-[var(--secondary)] to-[var(--accent)] rounded-full opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              {/* Glassmorphism background layer */}
              <div className="absolute -inset-1 bg-gradient-to-br from-white/10 to-white/5 dark:from-white/5 dark:to-white/2 rounded-full backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Main image container with modern styling */}
              <div className="relative overflow-hidden rounded-full">
                <motion.img
                  src={profilePhoto}
                  alt="Yatheesh Konduru"
                  className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover ring-2 ring-[var(--border)] ring-offset-4 ring-offset-[var(--bg-primary)] shadow-2xl shadow-[var(--accent)]/20 transition-all duration-500 group-hover:ring-[var(--accent)] group-hover:ring-4 group-hover:shadow-[var(--accent)]/40 group-hover:scale-105"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Subtle overlay gradient on hover */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-[var(--accent)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Floating particles effect */}
              <motion.div
                className="absolute -top-4 -right-4 w-3 h-3 bg-[var(--accent)] rounded-full blur-sm"
                animate={{
                  y: [-10, 10, -10],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-6 -left-6 w-4 h-4 bg-[var(--secondary)] rounded-full blur-sm"
                animate={{
                  y: [10, -10, 10],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
            </div>
          </motion.figure>

          {/* Content */}
          <header className="flex-1">
            <h1 className="text-5xl md:text-7xl font-bold text-[var(--text-primary)] mb-6">
              Yatheesh Konduru
            </h1>
            <p className="text-2xl md:text-3xl text-[var(--text-secondary)] mb-8">
              UI Architect / Principal Frontend Engineer
            </p>
            <div className="space-y-6 text-lg text-[var(--text-secondary)] mb-12 leading-relaxed">
              <p>
                I design and architect <span className="text-[var(--text-primary)] font-semibold">enterprise-grade frontend systems</span> that 
                operate under real-world constraints — offline environments, large data volumes, 
                long-running sessions, and strict security requirements.
              </p>
              <p>
                Over the last <span className="text-[var(--text-primary)] font-semibold">10+ years</span>, I've worked on complex React-based platforms, 
                including <span className="text-[var(--text-primary)] font-semibold">hybrid desktop applications (React + Electron)</span> used 
                by field engineers and enterprise teams. My focus goes beyond UI development into <span className="text-[var(--text-primary)] font-semibold">UI architecture</span> — 
                defining scalable frontend structures, state management strategies, performance budgets, 
                and design system governance that hold up as products and teams grow.
              </p>
              <p>
                I work at the intersection of <span className="text-[var(--text-primary)] font-semibold">engineering, product, and user experience</span>, 
                solving hard frontend problems that don't have textbook answers.
              </p>
            </div>

            <nav aria-label="Primary call-to-action" className="flex flex-wrap gap-4">
              <Button href="/projects" variant="primary">
                View Projects <ArrowRight size={20} className="inline ml-2" />
              </Button>
              <Button href="https://www.linkedin.com/in/yatheeshkonduru/" variant="secondary">
                <Linkedin size={20} className="inline mr-2" /> Connect on LinkedIn
              </Button>
            </nav>
          </header>
        </motion.div>
      </article>
    </section>
  )
}
