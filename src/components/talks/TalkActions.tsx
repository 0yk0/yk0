import { useState } from 'react'
import { FileText, Presentation, Play } from 'lucide-react'
import { SlidesViewer } from './SlidesViewer.tsx'
import { track } from '../../lib/analytics.ts'

interface TalkActionsProps {
  talkTitle: string
  /** PDF slides, viewed in the in-page viewer */
  slidesUrl?: string
  /** Live HTML deck, opened in its own tab */
  presentUrl?: string
  compact?: boolean
}

export function TalkActions({ talkTitle, slidesUrl, presentUrl, compact = false }: TalkActionsProps) {
  const [slidesOpen, setSlidesOpen] = useState(false)

  const btnClass = compact
    ? 'gr-btn gr-btn--sm gr-btn-primary w-full'
    : 'gr-btn gr-btn-primary'
  const secondaryClass = compact
    ? 'gr-btn gr-btn--sm gr-btn-secondary w-full'
    : 'gr-btn gr-btn-secondary'
  const iconSize = compact ? 13 : 15
  const wrapClass = compact ? 'flex flex-col gap-2' : 'flex flex-wrap items-center gap-3'

  if (!slidesUrl && !presentUrl) return null

  return (
    <>
      <div className={wrapClass}>
        {presentUrl && (
          <a
            href={presentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={btnClass}
            style={{ textDecoration: 'none' }}
            onClick={() => track('talk_present_open', { title: talkTitle })}
          >
            <Play size={iconSize} strokeWidth={2} aria-hidden="true" />
            Present
          </a>
        )}

        {slidesUrl && (
          <button
            type="button"
            onClick={() => { track('talk_slides_view', { title: talkTitle }); setSlidesOpen(true) }}
            className={presentUrl ? secondaryClass : btnClass}
          >
            <Presentation size={iconSize} strokeWidth={2} aria-hidden="true" />
            View Slides
          </button>
        )}

        {slidesUrl && (
          <a
            href={slidesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={secondaryClass}
            style={{ textDecoration: 'none' }}
            onClick={() => track('talk_slides_download', { title: talkTitle })}
          >
            <FileText size={iconSize} strokeWidth={2} aria-hidden="true" />
            Download PDF
          </a>
        )}
      </div>

      {slidesOpen && slidesUrl && (
        <SlidesViewer
          slidesUrl={slidesUrl}
          talkTitle={talkTitle}
          onClose={() => setSlidesOpen(false)}
        />
      )}
    </>
  )
}
