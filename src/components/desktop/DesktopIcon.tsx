import type { LucideIcon } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'

interface DesktopIconProps {
  name: string
  onDoubleClick: () => void
  icon: LucideIcon
  accentClassName?: string
  backgroundClassName?: string
  borderClassName?: string
}

export function DesktopIcon({
  name,
  onDoubleClick,
  icon: Icon,
  accentClassName = 'text-sky-300',
  backgroundClassName = 'from-sky-400/18 to-blue-600/14',
  borderClassName = 'border-sky-300/20 group-hover:border-sky-300/40',
}: DesktopIconProps) {
  const [clickTimer, setClickTimer] = useState<number | null>(null)
  const isMobile = useIsMobile()

  const handleClick = () => {
    if (isMobile) {
      onDoubleClick()
      return
    }

    if (clickTimer) {
      // Double click detected
      clearTimeout(clickTimer)
      setClickTimer(null)
      onDoubleClick()
    } else {
      // First click
      const timer = window.setTimeout(() => {
        setClickTimer(null)
      }, 300) // 300ms window for double-click
      setClickTimer(timer)
    }
  }

  return (
    <motion.div
      className="group flex w-full max-w-[7rem] cursor-pointer flex-col items-center gap-2 rounded-xl border border-transparent p-3 sm:max-w-[7.5rem] sm:p-4 hover:border-white/10 hover:bg-white/5"
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onDoubleClick()
        }
      }}
      aria-label={`Open ${name}`}
    >
      {/* Folder Icon */}
      <div className="relative">
        <motion.div
          className={`flex h-14 w-14 items-center justify-center rounded-[1.1rem] border bg-gradient-to-br sm:h-16 sm:w-16 ${backgroundClassName} ${borderClassName} shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors`}
          whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.15)' }}
        >
          <Icon size={34} className={accentClassName} strokeWidth={1.5} />
        </motion.div>
      </div>

      {/* Label */}
      <div className="text-center">
        <span className="text-xs font-medium leading-5 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] transition-colors group-hover:text-blue-300 sm:text-sm">
          {name}
        </span>
      </div>
    </motion.div>
  )
}
