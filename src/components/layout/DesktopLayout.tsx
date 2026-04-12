import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Layout } from '../layout/Layout'
import { MenuBar } from '../desktop/MenuBar'
import { Dock } from '../desktop/Dock'
import { DesktopBackground } from '../desktop/DesktopBackground'
import type { ReactNode } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'

interface DesktopLayoutProps {
  children: ReactNode
}

export function DesktopLayout({ children }: DesktopLayoutProps) {
  const navigate = useNavigate()
  const isMobile = useIsMobile()

  const handleClose = () => {
    navigate('/')
  }

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden">
      <DesktopBackground />

      {/* MenuBar */}
      <MenuBar />

      {!isMobile && <Dock />}

      {/* Finder Window - Animated */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, duration: 0.4 }}
        className="absolute inset-0 z-30 min-h-0"
      >
        <Layout onClose={handleClose} noWrapper>
          {children}
        </Layout>
      </motion.div>
    </div>
  )
}
