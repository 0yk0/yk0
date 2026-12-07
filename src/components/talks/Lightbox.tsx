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
        style={{ backgroundColor: 'rgba(22, 21, 18, 0.94)', backdropFilter: 'blur(4px)' }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label="Photo viewer"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="sketch-icon-btn absolute top-4 right-4"
          style={{ zIndex: 3 }}
          aria-label="Close photo viewer"
        >
          <X size={20} aria-hidden="true" />
        </button>

        {/* Prev arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="sketch-icon-btn absolute left-4 top-1/2 -translate-y-1/2 p-3"
            style={{ zIndex: 3 }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={24} aria-hidden="true" />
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
          className="object-contain"
          style={{
            userSelect: 'none',
            maxWidth: '84vw',
            maxHeight: '88vh',
            border: '3px solid var(--paper)',
            borderRadius: '14px 20px 12px 22px / 20px 12px 22px 14px',
            filter: 'grayscale(1) contrast(1.08)',
            boxShadow: '8px 8px 0 rgba(241, 237, 227, 0.18)',
            zIndex: 1,
          }}
          draggable={false}
        />

        {/* Next arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next() }}
            className="sketch-icon-btn absolute right-4 top-1/2 -translate-y-1/2 p-3"
            style={{ zIndex: 3 }}
            aria-label="Next photo"
          >
            <ChevronRight size={24} aria-hidden="true" />
          </button>
        )}

        {/* Counter */}
        {total > 1 && (
          <div
            className="sketch-badge absolute bottom-5 left-1/2 -translate-x-1/2"
            style={{ fontFamily: 'var(--font-mono)', zIndex: 3 }}
          >
            {index + 1} / {total}
          </div>
        )}


      </motion.div>
    </AnimatePresence>,
    document.body,
  )
}
