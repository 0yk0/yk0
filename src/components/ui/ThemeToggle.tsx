import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="p-2 rounded-lg hover:bg-[var(--bg-secondary)] transition-colors"
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {theme === 'dark' ? (
        <Sun size={20} className="text-[var(--text-secondary)]" />
      ) : (
        <Moon size={20} className="text-[var(--text-secondary)]" />
      )}
    </motion.button>
  )
}
