import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import profilePhoto from '../../assets/yatheesh_profile_photo.jpeg'

export function Hero() {
  return (
    <section className="px-5 py-8 md:px-16 md:py-20" aria-label="Hero introduction">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-5xl mx-auto"
      >
        {/* Availability Badge - Refined */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-10 md:mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/5 px-3 py-2 sm:gap-2.5 sm:px-4 sm:py-2.5">
            <div className="relative flex items-center justify-center">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              <div className="absolute w-2 h-2 bg-green-500 rounded-full animate-ping opacity-75" />
            </div>
            <span className="text-xs font-medium text-green-400 sm:text-sm">Available for new opportunities</span>
          </div>
        </motion.div>

        {/* Main Content - Improved Apple-style layout */}
        <div className="mb-10 grid gap-8 md:mb-16 md:grid-cols-[180px_1fr] md:gap-16 items-start">
          {/* Profile Picture - Refined minimal style */}
          <motion.figure
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto md:mx-0"
          >
            <img
              src={profilePhoto}
              alt="Yatheesh Konduru"
              className="h-28 w-28 rounded-2xl object-cover ring-1 ring-white/10 shadow-xl sm:h-32 sm:w-32 md:h-44 md:w-44"
            />
          </motion.figure>

          {/* Content - Typography focused */}
          <div className="text-center md:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mb-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-6xl"
            >
              Yatheesh Konduru
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-6 text-base font-normal text-gray-400 sm:text-lg md:mb-12 md:text-2xl"
            >
              UI Architect / Principal Frontend Engineer
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="max-w-2xl space-y-4 text-sm leading-7 text-gray-400 sm:text-base md:space-y-6 md:text-lg"
            >
              <p>
                I design and architect <span className="text-white font-medium">enterprise-grade frontend systems</span> that 
                operate under real-world constraints — offline environments, large data volumes, 
                long-running sessions, and strict security requirements.
              </p>
              <p>
                Over <span className="text-white font-medium">10+ years</span>, I've built complex React-based platforms, 
                including <span className="text-white font-medium">hybrid desktop applications</span> (React + Electron) used 
                by field engineers and enterprise teams.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Call to Actions - Separated section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col gap-6 border-t border-white/10 pt-6 md:gap-8 md:pt-8"
        >
          <div>
            <h2 className="mb-3 text-xs font-medium uppercase tracking-wider text-gray-500 sm:mb-4 sm:text-sm">
              What I'm Looking For
            </h2>
            <div className="flex items-start gap-3 max-w-3xl text-sm text-gray-400 sm:text-base">
              <Sparkles size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <span className="text-white font-medium">UI Architect / Principal Frontend Engineer</span> roles 
                where frontend architecture, scale, and system thinking are first-class concerns. 
                I thrive in environments tackling complex problems that demand thoughtful architectural decisions.
              </p>
            </div>
          </div>

        </motion.div>
      </motion.div>
    </section>
  )
}
