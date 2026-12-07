import { TalkHeader } from './TalkHeader.tsx'
import { TalkPhotoGrid } from './TalkPhotoGrid.tsx'
import { TalkActions } from './TalkActions.tsx'
import type { Talk } from '../../lib/talks.ts'

interface TalkCardProps {
  talk: Talk
}

export function TalkCard({ talk }: TalkCardProps) {
  return (
    <article className="mb-12 pb-10">
      <TalkHeader talk={talk} />

      <p
        className="mb-6 text-base leading-relaxed max-w-2xl"
        style={{ color: 'var(--ink-soft)' }}
      >
        {talk.description}
      </p>

      <TalkPhotoGrid photos={talk.photos} />

      <TalkActions talkTitle={talk.title} slidesUrl={talk.slidesUrl} presentUrl={talk.presentUrl} />

      <div className="sketch-rule mt-10" aria-hidden="true" />
    </article>
  )
}
