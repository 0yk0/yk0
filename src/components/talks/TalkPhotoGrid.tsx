import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lightbox } from './Lightbox.tsx'
import type { TalkPhoto } from '../../lib/talks.ts'

interface TalkPhotoGridProps {
  photos: TalkPhoto[]
}

export function TalkPhotoGrid({ photos }: TalkPhotoGridProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  if (photos.length === 0) return null

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            whileHover={{ rotate: -0.6 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="sketch-photo"
            style={{
              aspectRatio: '4/3',
              padding: 0,
              cursor: 'pointer',
              background: 'var(--paper-inset)',
            }}
            aria-label={`View photo: ${photo.alt}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
            />
            <motion.span
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              style={{ background: 'rgba(20, 20, 18, 0.45)', zIndex: 2 }}
              aria-hidden="true"
            >
              <span className="text-xs" style={{ color: 'var(--paper)' }}>View</span>
            </motion.span>
          </motion.button>
        ))}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={photos}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  )
}
