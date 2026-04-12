import { useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Maximize2, Minus, PanelLeft, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Rnd } from 'react-rnd'
import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'
import { useIsMobile } from '../../hooks/useIsMobile'

interface LayoutProps {
  children: ReactNode
  onClose?: () => void
  noWrapper?: boolean
}

const DESKTOP_WIDTH = 1200
const DESKTOP_HEIGHT = 700

export function Layout({ children, onClose, noWrapper = false }: LayoutProps) {
  const navigate = useNavigate()
  const location = useLocation()
  const isMobile = useIsMobile()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isMaximized, setIsMaximized] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isFocused, setIsFocused] = useState(true)
  const [windowSize, setWindowSize] = useState({ width: DESKTOP_WIDTH, height: DESKTOP_HEIGHT })
  const [windowPosition, setWindowPosition] = useState(() => {
    if (typeof window === 'undefined') {
      return { x: 24, y: 40 }
    }

    const centerX = (window.innerWidth - DESKTOP_WIDTH) / 2
    const centerY = (window.innerHeight - DESKTOP_HEIGHT) / 2

    return { x: Math.max(24, centerX), y: Math.max(40, centerY) }
  })

  const windowTitle = useMemo(() => {
    const path = location.pathname

    if (path === '/' || path === '/about') return 'About - Yatheesh Konduru'
    if (path === '/expertise') return 'Expertise'
    if (path === '/projects') return 'Projects'
    if (path === '/contact') return 'Contact'
    if (path.startsWith('/blog')) return 'Blog'

    return 'Portfolio'
  }, [location.pathname])

  const effectiveWindowSize = isMobile
    ? {
        width: typeof window === 'undefined' ? DESKTOP_WIDTH : window.innerWidth,
        height: typeof window === 'undefined' ? DESKTOP_HEIGHT : window.innerHeight,
      }
    : windowSize
  const effectiveSidebarOpen = isMobile ? sidebarOpen : false
  const shouldRenderWindow = !isMinimized || isMobile
  const mobileHeaderTitle = windowTitle.replace(' - Yatheesh Konduru', '')

  const handleSidebarClose = () => {
    setSidebarOpen(false)
  }

  const handleMaximize = () => {
    setIsFocused(true)
    setIsMinimized(false)
    setIsMaximized((current) => !current)
  }

  const handleMinimize = () => {
    if (isMobile) return
    setIsMinimized(true)
    setIsFocused(false)
  }

  const handleRestore = () => {
    setIsMinimized(false)
    setIsFocused(true)
  }

  const canGoBack = location.pathname !== '/about'

  const handleBack = () => {
    if (canGoBack && typeof window !== 'undefined' && window.history.length > 1) {
      navigate(-1)
      return
    }

    if (canGoBack) {
      if (onClose) {
        onClose()
      } else {
        navigate('/')
      }
    }
  }

  const handleForward = () => {
    navigate(1)
  }

  const shellClasses = [
    'flex h-full min-h-0 flex-col overflow-hidden border transition-[border-color,box-shadow,opacity,transform] duration-200 ease-out',
    isMobile ? 'rounded-none border-transparent shadow-none' : 'rounded-[1.35rem]',
    isFocused ? 'border-white/14 shadow-[0_30px_90px_rgba(0,0,0,0.42)]' : 'border-white/8 shadow-[0_16px_55px_rgba(0,0,0,0.28)] opacity-95',
  ].join(' ')

  const windowContent = (
    <div
      className={shellClasses}
      onMouseDown={() => setIsFocused(true)}
      onFocus={() => setIsFocused(true)}
      style={!isMaximized && !isMobile ? { width: windowSize.width, height: windowSize.height } : undefined}
    >
      {isMobile ? (
        <div className="relative flex h-14 items-center border-b border-white/8 bg-[linear-gradient(180deg,rgba(24,28,39,0.96),rgba(18,21,30,0.96))] px-3 backdrop-blur-2xl">
          <div className="relative z-10 flex min-w-[76px] items-center justify-start">
            {canGoBack ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[15px] font-medium text-sky-300"
                aria-label="Go back"
              >
                <ChevronLeft size={18} />
                Back
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center rounded-full px-2 py-1 text-[15px] font-medium text-sky-300"
                aria-label="Close"
              >
                Close
              </button>
            )}
          </div>

          <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center px-24">
            <div className="text-center">
              <span className="block truncate text-[15px] font-semibold text-white">{mobileHeaderTitle}</span>
            </div>
          </div>

          <div className="relative z-10 ml-auto flex min-w-[76px] justify-end">
            <button
              type="button"
              onClick={() => setSidebarOpen((current) => !current)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-gray-100 ring-1 ring-white/10"
              aria-label="Browse sections"
            >
              <PanelLeft size={18} />
            </button>
          </div>
        </div>
      ) : (
        <div
          className="relative flex h-12 cursor-move items-center border-b border-white/8 bg-[linear-gradient(180deg,rgba(44,48,60,0.96),rgba(29,31,39,0.96))] px-3 backdrop-blur-xl sm:h-11 sm:px-4"
          onDoubleClick={handleMaximize}
        >
          <div className="flex items-center gap-2">
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FF5F57]"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={onClose}
              aria-label="Close window"
            >
              <X size={8} className="text-[#7a0d07] opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#FFBD2E]"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleMinimize}
              aria-label="Minimize window"
            >
              <Minus size={8} className="text-[#7a5400] opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.button>
            <motion.button
              className="group flex h-3 w-3 items-center justify-center rounded-full bg-[#28C940]"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={handleMaximize}
              onDoubleClick={handleMaximize}
              aria-label="Maximize window"
            >
              <Maximize2 size={8} className="text-[#0d5f1d] opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.button>
          </div>
          <div className="pointer-events-none absolute left-1/2 max-w-[42vw] -translate-x-1/2 text-center sm:max-w-none">
            <span className="hidden truncate text-xs font-medium text-gray-200 sm:block sm:text-sm">{windowTitle}</span>
          </div>

          <div className="ml-auto hidden items-center gap-1 pr-0.5 sm:flex sm:gap-1.5 sm:pr-1">
            <motion.button
              className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/6 hover:text-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleBack}
              aria-label="Back"
              disabled={!canGoBack}
            >
              <ChevronLeft size={16} />
            </motion.button>
            <motion.button
              className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-white/6 hover:text-gray-200"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={handleForward}
              aria-label="Forward"
            >
              <ChevronRight size={16} />
            </motion.button>
          </div>
        </div>
      )}

      <div className="flex min-h-0 flex-1 overflow-hidden bg-[#151821]">
        <div className="hidden min-h-0 w-64 flex-shrink-0 overflow-y-auto border-r border-white/8 bg-[#11141b]/95 md:block">
          <Sidebar />
        </div>

        <AnimatePresence>
          {isMobile && effectiveSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSidebarOpen(false)}
                className="fixed inset-0 z-40 bg-black/55"
              />
              <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 260 }}
                className="fixed inset-x-0 bottom-0 z-50 max-h-[78dvh] overflow-hidden rounded-t-[1.75rem] border-t border-white/10 bg-[#11141b]/98 shadow-2xl"
              >
                <div className="flex justify-center pt-2">
                  <div className="h-1.5 w-12 rounded-full bg-white/20" />
                </div>
                <div className="flex items-center justify-between border-b border-white/8 px-5 py-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-gray-500">Browse</p>
                    <h2 className="mt-1 text-lg font-semibold text-white">Portfolio</h2>
                  </div>
                  <button
                    type="button"
                    onClick={handleSidebarClose}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/8 text-gray-200 ring-1 ring-white/10"
                    aria-label="Close sections sheet"
                  >
                    <X size={18} />
                  </button>
                </div>
                <div className="h-[calc(78dvh-4.5rem)] min-h-0 overflow-y-auto [-webkit-overflow-scrolling:touch]">
                  <Sidebar onNavigate={handleSidebarClose} />
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        <div className="min-h-0 flex-1 overflow-y-auto bg-[linear-gradient(180deg,#171b25_0%,#131720_100%)] pb-7 sm:pb-0 [-webkit-overflow-scrolling:touch]">
          {children}
        </div>
      </div>
    </div>
  )

  const desktopWindow = !isMobile && !isMaximized

  if (noWrapper) {
    return (
      <>
        <AnimatePresence>
          {isMinimized && !isMobile && (
            <motion.button
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              onClick={handleRestore}
              className="absolute bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full border border-white/14 bg-black/45 px-4 py-2 text-sm font-medium text-white shadow-xl backdrop-blur-xl"
            >
              Restore {windowTitle}
            </motion.button>
          )}
        </AnimatePresence>

        {shouldRenderWindow && (
          desktopWindow ? (
            <Rnd
              size={{ width: effectiveWindowSize.width, height: effectiveWindowSize.height }}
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
              minWidth={840}
              minHeight={540}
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
          ) : (
            <div className="h-[100dvh] w-full">{windowContent}</div>
          )
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-[#0d0d0d] p-4">
      {desktopWindow ? (
        <Rnd
          size={{ width: effectiveWindowSize.width, height: effectiveWindowSize.height }}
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
          minWidth={840}
          minHeight={540}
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
      ) : (
        <div className="h-[100dvh] w-full">{windowContent}</div>
      )}
    </div>
  )
}
