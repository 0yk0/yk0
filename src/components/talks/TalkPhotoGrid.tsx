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
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {photos.map((photo, i) => (
          <motion.button
            key={photo.src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="relative overflow-hidden rounded-lg focus:outline-none focus-visible:ring-2"
            style={{
              aspectRatio: '4/3',
              padding: 0,
              background: 'var(--surface-inset)',
              border: '1px solid var(--border)',
              cursor: 'pointer',
            }}
            aria-label={`View photo: ${photo.alt}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="w-full h-full object-cover"
              style={{ display: 'block' }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              style={{ background: 'rgba(0,0,0,0.3)' }}
            >
              <span className="text-white text-xs font-medium">View</span>
            </motion.div>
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
