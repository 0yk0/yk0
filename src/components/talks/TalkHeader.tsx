import { ExternalLink, MapPin, Calendar } from 'lucide-react'
import type { Talk } from '../../lib/talks.ts'

interface TalkHeaderProps {
  talk: Talk
}

export function TalkHeader({ talk }: TalkHeaderProps) {
  return (
    <div className="mb-4">
      <h2
        className="text-2xl md:text-3xl font-extrabold mb-2"
        style={{ color: 'var(--text)' }}
      >
        {talk.title}
      </h2>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: 'var(--text-subtle)' }}>
        <span className="font-medium" style={{ color: 'var(--text-body)' }}>
          {talk.venue}
        </span>
        <span className="flex items-center gap-1">
          <MapPin size={13} strokeWidth={2} />
          {talk.location}
        </span>
        <span className="flex items-center gap-1">
          <Calendar size={13} strokeWidth={2} />
          {talk.date}
        </span>
        {talk.eventUrl && (
          <a
            href={talk.eventUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors hover:underline"
            style={{ color: 'var(--link)', textDecoration: 'none' }}
          >
            <ExternalLink size={12} strokeWidth={2} />
            Meetup event
          </a>
        )}
      </div>
    </div>
  )
}
