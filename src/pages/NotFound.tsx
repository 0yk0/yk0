import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home as HomeIcon } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function NotFound() {
  return (
    <main className="container mx-auto px-4 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-9xl font-bold text-[var(--text-primary)] mb-4">
          404
        </h1>
        <h2 className="text-3xl font-semibold text-[var(--text-primary)] mb-4">
          Page Not Found
        </h2>
        <p className="text-xl text-[var(--text-secondary)] mb-12 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <nav aria-label="Return navigation">
          <Link to="/">
            <Button variant="primary">
              <HomeIcon size={20} className="inline mr-2" aria-hidden="true" />
              Back to Home
            </Button>
          </Link>
        </nav>
      </motion.div>
    </main>
  )
}
