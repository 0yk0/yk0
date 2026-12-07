import { motion } from 'framer-motion'
import { Home as HomeIcon } from 'lucide-react'
import { useRippleNavigate } from '../hooks/useRippleNavigate.ts'

export function NotFound() {
  const rippleNavigate = useRippleNavigate()

  return (
    <main className="gr-container py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div
          className="notfound-code text-[8rem] md:text-[10rem] leading-none mb-4 select-none"
          aria-hidden="true"
        >
          404
        </div>
        <h1 className="text-3xl md:text-4xl mb-3">
          <span className="marker">Page Not Found</span>
        </h1>
        <p className="text-lg mb-10 max-w-md mx-auto" style={{ color: 'var(--ink-muted)' }}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a
          href="/"
          className="gr-btn gr-btn-primary inline-flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault()
            const rect = e.currentTarget.getBoundingClientRect()
            rippleNavigate('/', { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
          }}
        >
          <HomeIcon size={18} aria-hidden="true" />
          Back to Home
        </a>
      </motion.div>
    </main>
  )
}
