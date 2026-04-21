import { useState } from 'react'
import { FileText, Presentation } from 'lucide-react'
import { SlidesViewer } from './SlidesViewer.tsx'
import { track } from '../../lib/analytics.ts'

interface TalkActionsProps {
  slidesUrl: string
  talkTitle: string
  compact?: boolean
}

export function TalkActions({ slidesUrl, talkTitle, compact = false }: TalkActionsProps) {
  const [slidesOpen, setSlidesOpen] = useState(false)

  const btnBase = compact
    ? 'inline-flex items-center justify-center gap-1.5 w-full px-3 py-1.5 rounded text-xs font-semibold transition-colors'
    : 'inline-flex items-center gap-2 px-5 py-2.5 rounded text-sm font-semibold transition-colors'
  const iconSize = compact ? 13 : 15
  const wrapClass = compact ? 'flex flex-col gap-2' : 'flex flex-wrap items-center gap-3'

  return (
    <>
      <div className={wrapClass}>
        {/* Primary: open slides viewer */}
        <button
          type="button"
          onClick={() => { track('talk_slides_view', { title: talkTitle }); setSlidesOpen(true) }}
          className={btnBase}
          style={{
            backgroundColor: 'var(--gr-green)',
            color: 'var(--gr-cream)',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--gr-green-dark)' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'var(--gr-green)' }}
        >
          <Presentation size={iconSize} strokeWidth={2} />
          View Slides
        </button>

        {/* Secondary: direct PDF download */}
        <a
          href={slidesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnBase}
          style={{
            backgroundColor: 'transparent',
            color: 'var(--gr-brown-mid)',
            border: '1px solid var(--gr-tan)',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gr-mocha)' }}
          onClick={() => track('talk_slides_download', { title: talkTitle })}
        >
          <FileText size={iconSize} strokeWidth={2} />
          Download PDF
        </a>
      </div>

      {slidesOpen && (
        <SlidesViewer
          slidesUrl={slidesUrl}
          talkTitle={talkTitle}
          onClose={() => setSlidesOpen(false)}
        />
      )}
    </>
  )
}
