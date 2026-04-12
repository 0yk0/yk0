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

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    track('talk_card_click', { slug: talk.slug, title: talk.title, venue: talk.venue })
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(detailUrl, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="rounded-lg overflow-hidden"
      style={{ border: '1px solid var(--gr-tan)', backgroundColor: 'var(--gr-cream-dark)' }}
    >
      {/* Cover photo */}
      {coverPhoto && (
        <a
          href={detailUrl}
          onClick={handleClick}
          className="block overflow-hidden"
          style={{ textDecoration: 'none' }}
          tabIndex={-1}
          aria-hidden="true"
        >
          <motion.img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.3 }}
            className="w-full object-cover"
            style={{ aspectRatio: '16/9', display: 'block' }}
            loading="lazy"
          />
        </a>
      )}

      {/* Card body */}
      <div className="p-5">
        {/* Title */}
        <h2 className="mb-2" style={{ fontFamily: 'Georgia, serif' }}>
          <a
            href={detailUrl}
            onClick={handleClick}
            className="text-xl font-bold leading-snug transition-colors hover:underline"
            style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
          >
            {talk.title}
          </a>
        </h2>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3 text-xs" style={{ color: 'var(--gr-mocha)' }}>
          <span className="font-medium" style={{ color: 'var(--gr-brown-mid)' }}>
            {talk.venue}
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={11} strokeWidth={2} />
            {talk.location}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={11} strokeWidth={2} />
            {talk.date}
          </span>
        </div>

        {/* Description excerpt */}
        <p
          className="mb-4 text-sm leading-relaxed"
          style={{
            color: 'var(--gr-brown-mid)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {talk.description}
        </p>

        {/* CTA */}
        <a
          href={detailUrl}
          onClick={handleClick}
          className="inline-flex items-center gap-1 text-sm font-medium transition-colors hover:underline"
          style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
        >
          View Talk
          <ArrowRight size={14} strokeWidth={2} />
        </a>
      </div>
    </motion.article>
  )
}
