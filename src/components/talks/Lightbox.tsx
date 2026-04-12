import { useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { TalkPhoto } from '../../lib/talks.ts'

interface LightboxProps {
  photos: TalkPhoto[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const total = photos.length
  const photo = photos[index]

  const prev = useCallback(() => {
    onNavigate((index - 1 + total) % total)
  }, [index, total, onNavigate])

  const next = useCallback(() => {
    onNavigate((index + 1) % total)
  }, [index, total, onNavigate])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handleKey)
    // Prevent body scroll while open
    const prev_overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prev_overflow
    }
  }, [onClose, prev, next])

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[999] flex items-center justify-center"
        style={{ backgroundColor: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label="Photo viewer"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full transition-colors"
          style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer' }}
          aria-label="Close photo viewer"
        >
          <X size={20} />
        </button>

        {/* Prev arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors"
            style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer' }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Image */}
        <motion.img
          key={photo.src}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          src={photo.src}
          alt={photo.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[88vh] max-w-[88vw] rounded-lg object-contain shadow-2xl"
          style={{ userSelect: 'none' }}
          draggable={false}
        />

        {/* Next arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors"
            style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer' }}
            aria-label="Next photo"
          >
            <ChevronRight size={24} />
          </button>
        )}

        {/* Counter */}
        {total > 1 && (
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium px-3 py-1 rounded-full"
            style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)' }}
          >
            {index + 1} / {total}
          </div>
        )}


      </motion.div>
    </AnimatePresence>,
    document.body,
  )
}
