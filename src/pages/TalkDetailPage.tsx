import { useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, ExternalLink, Images, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { getTalkBySlug } from '../lib/talksData.ts'
import { SEO } from '../components/seo/SEO.tsx'
import { TalkPhotoGrid } from '../components/talks/TalkPhotoGrid.tsx'
import { TalkActions } from '../components/talks/TalkActions.tsx'
import { useRippleNavigate } from '../hooks/useRippleNavigate.ts'
import { track } from '../lib/analytics.ts'


export function TalkDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const talk = slug ? getTalkBySlug(slug) : undefined
  const rippleNavigate = useRippleNavigate()

  useEffect(() => {
    if (talk) track('talk_detail_view', { slug: talk.slug, title: talk.title, venue: talk.venue })
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleBackClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate('/talks', { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  if (!talk) {
    return (
      <div className="gr-container py-20 text-center">
        <h1 className="mb-4 text-3xl">
          Talk Not Found
        </h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--ink-muted)' }}>
          The talk you're looking for doesn't exist.
        </p>
        <a
          href="/talks"
          onClick={handleBackClick}
          className="gr-btn gr-btn-primary text-sm"
          style={{ textDecoration: 'none' }}
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Talks
        </a>
      </div>
    )
  }

  const coverPhoto = talk.photos[0]

  return (
    <>
      <SEO
        title={talk.title}
        description={talk.description}
        image={coverPhoto?.src}
        url={`/talks/${talk.slug}`}
      />

      {/* ── Hero band ── */}
      {coverPhoto && (
        <div
          className="relative w-full overflow-hidden"
          style={{ height: 'clamp(220px, 40vh, 420px)', borderBottom: '2px solid var(--ink)' }}
        >
          <img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ filter: 'grayscale(1) contrast(1.1) brightness(0.9)' }}
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)',
            }}
            aria-hidden="true"
          />
          <div className="absolute bottom-0 left-0 right-0 gr-container pb-6 pt-10">
            <h1
              className="text-2xl md:text-4xl leading-tight mb-2"
              style={{ color: '#faf8f5', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
            >
              {talk.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: 'rgba(250,248,245,0.85)' }}>
              <span style={{ fontWeight: 600 }}>{talk.venue}</span>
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
                  style={{ color: 'rgba(250,248,245,0.85)', textDecoration: 'none' }}
                >
                  <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                  Meetup event
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Hero band (typographic fallback for talks without a photo) ── */}
      {!coverPhoto && (
        <div className="gr-container" style={{ paddingTop: '88px' }}>
          <div className="sketch-badge sketch-badge--yellow mb-4">
            {talk.status === 'upcoming' ? 'Upcoming talk' : 'Talk'}
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl mb-4" style={{ maxWidth: '26ch' }}>
            {talk.title}
          </h1>
          <div
            className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"
            style={{ color: 'var(--ink-muted)' }}
          >
            <span style={{ color: 'var(--ink-soft)', fontWeight: 600 }}>{talk.venue}</span>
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
                style={{ color: 'var(--ink-muted)', textDecoration: 'none' }}
              >
                <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                Event page
              </a>
            )}
          </div>
          <div className="sketch-rule mt-8" aria-hidden="true" />
        </div>
      )}

      {/* ── Body ── */}
      <div className="gr-container" style={{ paddingTop: coverPhoto ? '80px' : '40px', paddingBottom: '80px' }}>
        <motion.div
          className="flex flex-col md:flex-row md:gap-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {/* ── Main column ── */}
          <main className="flex-1 min-w-0">
            <a
              href="/talks"
              onClick={handleBackClick}
              className="sketch-badge sketch-badge--blue mb-8"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              All Talks
            </a>

            <section className="mb-10">
              <h2
                className="mb-3 text-xs uppercase tracking-widest"
                style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
              >
                About this talk
              </h2>
              <div className="sketch-rule mb-4" aria-hidden="true" />
              <p className="text-base leading-relaxed" style={{ color: 'var(--ink-soft)' }}>
                {talk.description}
              </p>
            </section>

            {talk.photos.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs uppercase tracking-widest"
                  style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                >
                  Photos from the event
                </h2>
                <div className="sketch-rule mb-4" aria-hidden="true" />
                <TalkPhotoGrid photos={talk.photos} />
              </section>
            )}

            {talk.references && talk.references.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs uppercase tracking-widest"
                  style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                >
                  Related &amp; Reference Links
                </h2>
                <div className="sketch-rule mb-4" aria-hidden="true" />
                <ul className="space-y-4 list-none p-0">
                  {talk.references.map((ref) => (
                    <li key={ref.url} className="flex items-start gap-3 gr-card p-4">
                      <BookOpen
                        size={14}
                        strokeWidth={2}
                        className="mt-0.5 flex-shrink-0"
                        style={{ color: 'var(--ink-subtle)' }}
                        aria-hidden="true"
                      />
                      <div>
                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm hover:underline"
                          style={{ color: 'var(--ink)', textDecoration: 'none' }}
                        >
                          {ref.label}
                          <ExternalLink size={11} strokeWidth={2} className="inline ml-1 opacity-60" aria-hidden="true" />
                        </a>
                        {ref.description && (
                          <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                            {ref.description}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </main>

          {/* ── Sidebar ── */}
          <aside className="mt-10 md:mt-0 md:w-56 flex-shrink-0">
            <div className="gr-card p-6 sticky top-20 space-y-4">
              <div>
                <h3
                  className="mb-3 text-xs uppercase tracking-wider"
                  style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }}
                >
                  Event details
                </h3>
                <dl className="space-y-2 text-sm" style={{ color: 'var(--ink-soft)' }}>
                  <div>
                    <dt style={{ color: 'var(--ink)', fontWeight: 600 }}>Venue</dt>
                    <dd>{talk.venue}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--ink)', fontWeight: 600 }}>Location</dt>
                    <dd>{talk.location}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--ink)', fontWeight: 600 }}>Date</dt>
                    <dd>{talk.date}</dd>
                  </div>
                </dl>
              </div>

              {talk.eventUrl && (
                <a
                  href={talk.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-secondary text-xs w-full"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={12} strokeWidth={2} aria-hidden="true" />
                  View event page
                </a>
              )}

              {talk.photos.length > 0 && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: 'var(--ink-subtle)' }}
                >
                  <Images size={13} strokeWidth={2} aria-hidden="true" />
                  {talk.photos.length} photo{talk.photos.length !== 1 ? 's' : ''}
                </div>
              )}

              {(talk.presentUrl || talk.slidesUrl) && (
                <div>
                  <div className="sketch-rule mb-4" aria-hidden="true" />
                  <TalkActions talkTitle={talk.title} slidesUrl={talk.slidesUrl} presentUrl={talk.presentUrl} compact />
                </div>
              )}

              {!talk.presentUrl && !talk.slidesUrl && talk.status === 'upcoming' && (
                <div>
                  <div className="sketch-rule mb-4" aria-hidden="true" />
                  <p className="m-0 text-xs leading-relaxed" style={{ color: 'var(--ink-subtle)' }}>
                    Slides and speaker notes are published here once the talk is confirmed.
                  </p>
                </div>
              )}
            </div>
          </aside>
        </motion.div>
      </div>
    </>
  )
}
