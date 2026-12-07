import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Mic } from 'lucide-react'
import { SEO } from '../components/seo/SEO.tsx'
import { TalkPreviewCard } from '../components/talks/TalkPreviewCard.tsx'
import { getAllTalks } from '../lib/talksData.ts'
import { track } from '../lib/analytics.ts'

export function TalksPage() {
  const allTalks = getAllTalks()

  useEffect(() => {
    track('talks_page_view')
  }, [])

  return (
    <>
      <SEO
        title="Talks"
        description="Conference talks and meetup presentations by Yatheesh Konduru on React, AI-ready web apps, frontend architecture, and engineering craft."
      />

      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--purple mb-4">
            <Mic size={13} aria-hidden="true" />
            Talks
          </div>

          <h1 className="mb-4 text-3xl md:text-4xl lg:text-5xl">
            Talks &amp; Presentations
          </h1>
          <p className="mb-12 text-base" style={{ color: 'var(--ink-muted)' }}>
            {allTalks.length} talk{allTalks.length !== 1 ? 's' : ''} at meetups and conferences
          </p>

          {allTalks.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)' }}>No talks yet. Check back soon.</p>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {allTalks.map((talk) => (
                <TalkPreviewCard key={talk.id} talk={talk} />
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </>
  )
}
