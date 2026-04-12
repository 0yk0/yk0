import { Maximize2, Minus, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Rnd } from 'react-rnd'
import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../../hooks/useIsMobile'

const DEFAULT_WIDTH = 980
const DEFAULT_HEIGHT = 680

export function ResumePreview() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFocused, setIsFocused] = useState(true)
  const [windowSize, setWindowSize] = useState({ width: DEFAULT_WIDTH, height: DEFAULT_HEIGHT })
  const [windowPosition, setWindowPosition] = useState(() => {
    if (typeof window === 'undefined') {
      return { x: 0, y: 0 }
    }

    const centerX = (window.innerWidth - DEFAULT_WIDTH) / 2
    const centerY = (window.innerHeight - DEFAULT_HEIGHT) / 2

    return { x: Math.max(0, centerX), y: Math.max(0, centerY) }
  })

  const handleClose = () => {
    navigate('/')
  }

  const handleMinimize = () => {
    if (isMobile) return
    setIsMinimized(true)
    setIsFocused(false)
  }

  const handleMaximize = () => {
    setIsFocused(true)
    setIsMinimized(false)
    setIsMaximized((current) => !current)
  }

  const windowContent = (
    <div
      className={[
        'flex h-full min-h-0 flex-col overflow-hidden border transition-[border-color,box-shadow,opacity] duration-200',
        isMobile ? 'rounded-none border-transparent shadow-none' : 'rounded-[1.2rem]',
        isFocused ? 'border-white/14 shadow-[0_26px_80px_rgba(0,0,0,0.38)]' : 'border-white/8 shadow-[0_16px_42px_rgba(0,0,0,0.24)] opacity-95',
      ].join(' ')}
      onMouseDown={() => setIsFocused(true)}
    >
      {isMobile ? (
        <div className="relative flex h-14 items-center border-b border-[#34373f] bg-[linear-gradient(180deg,#20242d,#171b22)] px-3 backdrop-blur-xl">
          <button
            type="button"
            onClick={handleClose}
            className="relative z-10 inline-flex min-w-[58px] items-center gap-1 rounded-full px-2 py-1 text-[15px] font-medium text-sky-300"
            aria-label="Close resume preview"
          >
            <X size={16} />
            Close
          </button>

          <div className="pointer-events-none absolute inset-x-0 flex justify-center px-20">
            <div className="text-center">
              <span className="block truncate text-[15px] font-semibold text-white">Resume</span>
              <span className="block text-[11px] text-gray-400">PDF document</span>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="relative flex h-12 cursor-move items-center border-b border-[#3a3a3a] bg-[#252526] px-3 sm:h-10 sm:px-4"
          onDoubleClick={handleMaximize}
        >
          <div className="flex items-center gap-2">
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              aria-label="Close resume preview"
            >
              <X size={8} className="text-[#8D0000] opacity-0 group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FFBD2E]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleMinimize}
              aria-label="Minimize resume preview"
            >
              <Minus size={8} className="text-[#8D6900] opacity-0 group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#28C940]"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleMaximize}
              aria-label="Maximize resume preview"
            >
              <Maximize2 size={8} className="text-[#006700] opacity-0 group-hover:opacity-100" />
            </motion.button>
          </div>

          <div className="absolute inset-x-0 flex justify-center px-16 sm:left-1/2 sm:max-w-none sm:-translate-x-1/2 sm:px-0">
            <span className="block truncate text-sm text-gray-300">Resume.pdf</span>
          </div>
        </div>
      )}

      {!isMobile && (
        <div className="border-b border-[#3a3a3a] bg-[#1f2023] px-3 py-2 text-xs text-gray-400 sm:px-4">
          Preview
        </div>
      )}

      <div className="min-h-0 flex-1 overflow-auto bg-[#17181c] p-2 sm:p-3 md:p-4 [-webkit-overflow-scrolling:touch]">
        <div className="h-full min-h-0 overflow-hidden rounded-none border border-white/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,0.25)] sm:rounded-lg">
          <iframe
            src="/Yatheesh_Konduru_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0&view=FitH"
            title="Yatheesh Konduru Resume"
            className="h-full w-full"
          />
        </div>
      </div>

      <div className="flex h-6 items-center justify-between bg-[#0f62a9] px-3 text-[10px] text-white sm:px-4 sm:text-xs">
        <span>PDF document</span>
        <span>Read-only preview</span>
      </div>
    </div>
  )

  if (isMinimized && !isMobile) {
    return (
      <motion.button
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => {
          setIsMinimized(false)
          setIsFocused(true)
        }}
        className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/14 bg-black/45 px-4 py-2 text-sm font-medium text-white shadow-xl backdrop-blur-xl"
      >
        Restore Resume.pdf
      </motion.button>
    )
  }

  if (isMobile || isMaximized) {
    return <div className="h-[100dvh] w-full">{windowContent}</div>
  }

  return (
    <Rnd
      size={{ width: windowSize.width, height: windowSize.height }}
      position={windowPosition}
      onDragStart={() => setIsFocused(true)}
      onDragStop={(_event, data) => {
        setWindowPosition({ x: data.x, y: data.y })
      }}
      onResizeStart={() => setIsFocused(true)}
      onResizeStop={(_event, _direction, ref, _delta, position) => {
        setWindowSize({
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        })
        setWindowPosition(position)
      }}
      minWidth={680}
      minHeight={460}
      bounds="parent"
      dragHandleClassName="cursor-move"
      enableResizing={{
        top: true,
        right: true,
        bottom: true,
        left: true,
        topRight: true,
        bottomRight: true,
        bottomLeft: true,
        topLeft: true,
      }}
    >
      {windowContent}
    </Rnd>
  )
}
