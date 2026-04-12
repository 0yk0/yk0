import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { Mic } from 'lucide-react'
import { SEO } from '../components/seo/SEO.tsx'
import { PageBreadcrumb } from '../components/ui/PageBreadcrumb.tsx'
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

      <PageBreadcrumb crumbs={[{ label: 'Talks' }]} />

      <div className="gr-container py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Page heading */}
          <div className="flex items-center gap-3 mb-2">
            <Mic size={28} strokeWidth={1.5} style={{ color: 'var(--gr-green)' }} />
            <h1
              className="text-3xl md:text-4xl font-bold"
              style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
            >
              Talks &amp; Presentations
            </h1>
          </div>
          <p className="mb-10 text-sm" style={{ color: 'var(--gr-mocha)' }}>
            {allTalks.length} talk{allTalks.length !== 1 ? 's' : ''} at meetups and conferences
          </p>

          {/* Talk grid */}
          {allTalks.length === 0 ? (
            <p style={{ color: 'var(--gr-mocha)' }}>No talks yet. Check back soon.</p>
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
