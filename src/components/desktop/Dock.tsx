import { Folder, Linkedin, Mail } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useIsMobile } from '../../hooks/useIsMobile'

interface DockItem {
  label: string
  icon: typeof Folder
  accentClassName: string
  action: () => void
  active?: boolean
}

export function Dock() {
  const [isVisible, setIsVisible] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const isMobile = useIsMobile()

  const dockItems = useMemo<DockItem[]>(() => [
    {
      icon: Folder,
      label: 'Portfolio',
      accentClassName: 'text-sky-300',
      action: () => navigate('/about'),
      active: location.pathname !== '/',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      accentClassName: 'text-cyan-300',
      action: () => window.open('https://www.linkedin.com/in/yatheeshkonduru/', '_blank', 'noopener,noreferrer'),
    },
    {
      icon: Mail,
      label: 'Email',
      accentClassName: 'text-rose-300',
      action: () => {
        window.location.href = 'mailto:yatheesh.konduru@outlook.com'
      },
    },
  ], [location.pathname, navigate])

  if (isMobile) {
    return null
  }

  return (
    <>
      <div
        className="fixed inset-x-0 bottom-0 z-40 h-5"
        onMouseEnter={() => setIsVisible(true)}
      />

      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed bottom-0 left-1/2 z-50 -translate-x-1/2 pb-3"
            onMouseLeave={() => setIsVisible(false)}
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', damping: 24, stiffness: 220 }}
          >
            <div className="flex items-end gap-2 rounded-[1.8rem] border border-white/12 bg-black/32 px-4 py-3 backdrop-blur-2xl shadow-[0_22px_80px_rgba(0,0,0,0.35)]">
              {dockItems.map((item) => (
                <motion.button
                  key={item.label}
                  type="button"
                  className="group relative flex cursor-pointer flex-col items-center"
                  onClick={item.action}
                  whileHover={{ y: -10, scale: 1.12 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 18 }}
                  aria-label={item.label}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-[1.1rem] border border-white/14 bg-[linear-gradient(180deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors group-hover:border-white/22">
                    <item.icon size={28} className={item.accentClassName} strokeWidth={1.6} />
                  </div>

                  <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 rounded-md bg-black/80 px-3 py-1 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {item.label}
                  </div>

                  {item.active && <span className="absolute -bottom-1 h-1.5 w-1.5 rounded-full bg-white/70" />}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
