import { TalkHeader } from './TalkHeader.tsx'
import { TalkPhotoGrid } from './TalkPhotoGrid.tsx'
import { TalkActions } from './TalkActions.tsx'
import type { Talk } from '../../lib/talks.ts'

interface TalkCardProps {
  talk: Talk
}

export function TalkCard({ talk }: TalkCardProps) {
  return (
    <article
      className="mb-12 pb-12"
      style={{ borderBottom: '2px solid var(--border)' }}
    >
      <TalkHeader talk={talk} />

      <p
        className="mb-6 text-base leading-relaxed max-w-2xl"
        style={{ color: 'var(--text-body)' }}
      >
        {talk.description}
      </p>

      <TalkPhotoGrid photos={talk.photos} />

      <TalkActions slidesUrl={talk.slidesUrl} talkTitle={talk.title} />
    </article>
  )
}
