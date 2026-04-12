import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className = '', hover = true }: CardProps) {
  const baseClasses = 'bg-[#1a1a1a] border border-[#2c2c2e] rounded-lg p-6'
  const classes = `${baseClasses} ${className}`

  if (hover) {
    return (
      <motion.div
        className={classes}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
      >
        {children}
      </motion.div>
    )
  }

  return <div className={classes}>{children}</div>
}
