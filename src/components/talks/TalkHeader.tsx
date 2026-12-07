import { ExternalLink, MapPin, Calendar } from 'lucide-react'
import type { Talk } from '../../lib/talks.ts'

interface TalkHeaderProps {
  talk: Talk
}

export function TalkHeader({ talk }: TalkHeaderProps) {
  return (
    <div className="mb-4">
      <h2 className="text-2xl md:text-3xl mb-2">
        {talk.title}
      </h2>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: 'var(--ink-subtle)' }}>
        <span style={{ color: 'var(--ink-soft)' }}>
          {talk.venue}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={13} strokeWidth={2} aria-hidden="true" />
          {talk.location}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={13} strokeWidth={2} aria-hidden="true" />
          {talk.date}
        </span>
        {talk.eventUrl && (
          <a
            href={talk.eventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:underline"
            style={{ color: 'var(--ink)', textDecoration: 'none' }}
          >
            <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
            Meetup event
          </a>
        )}
      </div>
    </div>
  )
}
