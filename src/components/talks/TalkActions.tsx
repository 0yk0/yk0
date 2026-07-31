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
    ? 'inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-full text-xs font-bold transition-all'
    : 'inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-all'
  const iconSize = compact ? 13 : 15
  const wrapClass = compact ? 'flex flex-col gap-2' : 'flex flex-wrap items-center gap-3'

  return (
    <>
      <div className={wrapClass}>
        <button
          type="button"
          onClick={() => { track('talk_slides_view', { title: talkTitle }); setSlidesOpen(true) }}
          className={btnBase}
          style={{
            backgroundColor: '#F5C542',
            color: '#111827',
            border: 'none',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#E5B532' }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#F5C542' }}
        >
          <Presentation size={iconSize} strokeWidth={2} />
          View Slides
        </button>

        <a
          href={slidesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={btnBase}
          style={{
            backgroundColor: 'transparent',
            color: 'var(--text-body)',
            border: '2px solid var(--border)',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--border-strong)' }}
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
