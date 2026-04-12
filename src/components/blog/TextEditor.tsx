import { X, Minus, Maximize2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Rnd } from 'react-rnd'
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useIsMobile } from '../../hooks/useIsMobile'

interface TextEditorProps {
  fileName: string
  children: ReactNode
  fileType?: string
}

export function TextEditor({ fileName, children, fileType = 'markdown' }: TextEditorProps) {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFocused, setIsFocused] = useState(true)
  const [windowSize, setWindowSize] = useState({ width: 1000, height: 600 })
  const [windowPosition, setWindowPosition] = useState({ x: 0, y: 0 })

  const handleClose = () => {
    navigate('/blog')
  }

  const handleMaximize = () => {
    setIsFocused(true)
    setIsMinimized(false)
    setIsMaximized(!isMaximized)
  }

  const handleMinimize = () => {
    if (isMobile) return
    setIsMinimized(true)
    setIsFocused(false)
  }

  // Center window on initial load
  useEffect(() => {
    if (typeof window !== 'undefined' && !isMobile) {
      const centerX = (window.innerWidth - 1000) / 2
      const centerY = (window.innerHeight - 600) / 2
      setWindowPosition({ x: Math.max(0, centerX), y: Math.max(0, centerY) })
    }
    // Only run on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (isMobile) {
      setIsMinimized(false)
    }
  }, [isMobile])

  const editorContent = (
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
            aria-label="Back to blog"
          >
            <X size={16} />
            Close
          </button>

          <div className="pointer-events-none absolute inset-x-0 flex justify-center px-20">
            <div className="text-center">
              <span className="block truncate text-[15px] font-semibold text-white">{fileName}</span>
              <span className="block text-[11px] text-gray-400 capitalize">{fileType}</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative flex h-12 cursor-move items-center border-b border-[#3a3a3a] bg-[#252526] px-3 sm:h-9 sm:px-4">
          <div className="flex items-center gap-2">
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57] hover:bg-[#FF5F57]/80"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              aria-label="Close"
            >
              <X size={8} className="text-[#8D0000] opacity-0 group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FFBD2E] hover:bg-[#FFBD2E]/80"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleMinimize}
              aria-label="Minimize"
            >
              <Minus size={8} className="text-[#8D6900] opacity-0 group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#28C940] hover:bg-[#28C940]/80"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleMaximize}
              onDoubleClick={handleMaximize}
              aria-label="Maximize"
            >
              <Maximize2 size={8} className="text-[#006700] opacity-0 group-hover:opacity-100" />
            </motion.button>
          </div>

          <div className="absolute inset-x-0 flex justify-center px-16 sm:left-1/2 sm:max-w-none sm:-translate-x-1/2 sm:px-0">
            <span className="block truncate text-sm text-gray-300 sm:text-sm">{fileName}</span>
          </div>
        </div>
      )}

      {!isMobile && (
        <div className="flex h-9 items-center border-b border-[#3a3a3a] bg-[#252526] px-2">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-2 border-t-2 border-blue-500 bg-[#1e1e1e] px-3 py-1.5 text-gray-300">
              <span className="text-xs">{fileName}</span>
            </div>
          </div>
        </div>
      )}

      {/* Content area */}
      <div className="min-h-0 flex-1 overflow-auto bg-[#1e1e1e] [-webkit-overflow-scrolling:touch]">
        <div className="px-4 py-5 font-mono text-[13px] leading-7 text-gray-200 sm:px-8 sm:py-6 sm:text-sm sm:leading-relaxed">
          {children}
        </div>
      </div>

      {/* Status bar */}
      <div className="flex h-6 items-center justify-between bg-[#0f62a9] px-3 text-[10px] text-white sm:px-4 sm:text-xs">
        <div className="flex items-center gap-2 sm:gap-4">
          <span>UTF-8</span>
          <span>LF</span>
          <span className="hidden capitalize sm:inline">{fileType}</span>
        </div>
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
        Restore {fileName}
      </motion.button>
    )
  }

  if (isMobile || isMaximized) {
    return (
      <div className="h-[100dvh] w-full">
        {editorContent}
      </div>
    )
  }

  return (
    <Rnd
      size={{ width: windowSize.width, height: windowSize.height }}
      position={windowPosition}
      onDragStart={() => setIsFocused(true)}
      onDragStop={(_e, d) => {
        setWindowPosition({ x: d.x, y: d.y })
      }}
      onResizeStart={() => setIsFocused(true)}
      onResizeStop={(_e, _direction, ref, _delta, position) => {
        setWindowSize({
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        })
        setWindowPosition(position)
      }}
      minWidth={600}
      minHeight={400}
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
      {editorContent}
    </Rnd>
  )
}
