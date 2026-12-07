import { motion } from 'framer-motion'
import { MapPin, Calendar, ArrowRight } from 'lucide-react'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import type { Talk } from '../../lib/talks.ts'
import { track } from '../../lib/analytics.ts'

interface TalkPreviewCardProps {
  talk: Talk
}

export function TalkPreviewCard({ talk }: TalkPreviewCardProps) {
  const rippleNavigate = useRippleNavigate()
  const coverPhoto = talk.photos[0]
  const detailUrl = `/talks/${talk.slug}`
  const isUpcoming = talk.status === 'upcoming'

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    track('talk_card_click', { slug: talk.slug, title: talk.title, venue: talk.venue })
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(detailUrl, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="gr-card"
    >
      {coverPhoto ? (
        <a
          href={detailUrl}
          onClick={handleClick}
          className="sketch-photo block m-3 mb-0"
          style={{ aspectRatio: '16/9', textDecoration: 'none' }}
          tabIndex={-1}
          aria-hidden="true"
        >
          <motion.img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.3 }}
            loading="lazy"
          />
        </a>
      ) : (
        <div
          className="m-3 mb-0 flex flex-col items-center justify-center gap-3"
          style={{
            aspectRatio: '16/9',
            border: '2px solid var(--ink)',
            borderRadius: '10px',
            background: 'var(--paper-inset)',
            backgroundImage:
              'linear-gradient(var(--ink-faint) 1px, transparent 1px), linear-gradient(90deg, var(--ink-faint) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
          aria-hidden="true"
        >
          <span className="sketch-badge sketch-badge--yellow">
            {isUpcoming ? 'Upcoming' : 'Slides'}
          </span>
          <span
            className="text-xs px-4 text-center"
            style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
          >
            {talk.presentUrl || talk.slidesUrl ? 'Talk deck' : 'Slides to follow'}
          </span>
        </div>
      )}

      <div className="p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2 text-xs" style={{ color: 'var(--ink-subtle)' }}>
          <span style={{ color: 'var(--ink-soft)' }}>
            {talk.venue}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={11} strokeWidth={2} aria-hidden="true" />
            {talk.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={11} strokeWidth={2} aria-hidden="true" />
            {talk.date}
          </span>
        </div>

        <h2 className="mb-3 text-lg leading-snug">
          <a
            href={detailUrl}
            onClick={handleClick}
            className="hover:underline"
            style={{ color: 'var(--ink)', textDecoration: 'none', fontFamily: 'inherit', fontSize: 'inherit' }}
          >
            {talk.title}
          </a>
        </h2>

        <p
          className="mb-4 text-sm leading-relaxed"
          style={{
            color: 'var(--ink-muted)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {talk.description}
        </p>

        <a
          href={detailUrl}
          onClick={handleClick}
          className="sketch-read-link inline-flex items-center gap-1 text-sm transition-all hover:gap-2"
          style={{ textDecoration: 'none' }}
        >
          View Talk
          <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  )
}
