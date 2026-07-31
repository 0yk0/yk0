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
        <h1
          className="mb-4 text-3xl font-extrabold"
          style={{ color: 'var(--text)' }}
        >
          Talk Not Found
        </h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--text-muted)' }}>
          The talk you're looking for doesn't exist.
        </p>
        <a
          href="/talks"
          onClick={handleBackClick}
          className="gr-btn gr-btn-primary text-sm"
          style={{ textDecoration: 'none' }}
        >
          <ArrowLeft size={14} />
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
          style={{ height: 'clamp(220px, 40vh, 420px)' }}
        >
          <img
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)',
            }}
          />
          <div className="absolute bottom-0 left-0 right-0 gr-container pb-6 pt-10">
            <h1
              className="text-2xl md:text-4xl font-extrabold leading-tight mb-2"
              style={{ color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
            >
              {talk.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
              <span className="font-semibold">{talk.venue}</span>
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
                  className="flex items-center gap-1 hover:underline"
                  style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}
                >
                  <ExternalLink size={12} strokeWidth={2} />
                  Meetup event
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── Body ── */}
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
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
              className="inline-flex items-center gap-1 mb-8 text-sm font-semibold rounded-full px-3 py-1 transition-all"
              style={{ color: '#2563EB', textDecoration: 'none', backgroundColor: '#DBEAFE' }}
            >
              <ArrowLeft size={14} />
              All Talks
            </a>

            <section className="mb-10">
              <h2
                className="mb-3 text-xs font-bold uppercase tracking-widest"
                style={{ color: 'var(--text-subtle)' }}
              >
                About this talk
              </h2>
              <div style={{ borderTop: '2px solid var(--border)', paddingTop: '1rem' }}>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-body)' }}>
                  {talk.description}
                </p>
              </div>
            </section>

            {talk.photos.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--text-subtle)' }}
                >
                  Photos from the event
                </h2>
                <div style={{ borderTop: '2px solid var(--border)', paddingTop: '1rem' }}>
                  <TalkPhotoGrid photos={talk.photos} />
                </div>
              </section>
            )}

            {talk.references && talk.references.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs font-bold uppercase tracking-widest"
                  style={{ color: 'var(--text-subtle)' }}
                >
                  Related &amp; Reference Links
                </h2>
                <div style={{ borderTop: '2px solid var(--border)', paddingTop: '1rem' }}>
                  <ul className="space-y-4">
                    {talk.references.map((ref) => (
                      <li key={ref.url} className="flex items-start gap-3 gr-card p-4">
                        <BookOpen
                          size={14}
                          strokeWidth={2}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: 'var(--text-subtle)' }}
                        />
                        <div>
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-semibold hover:underline"
                            style={{ color: 'var(--link)', textDecoration: 'none' }}
                          >
                            {ref.label}
                            <ExternalLink size={11} strokeWidth={2} className="inline ml-1 opacity-60" />
                          </a>
                          {ref.description && (
                            <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                              {ref.description}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}
          </main>

          {/* ── Sidebar ── */}
          <aside className="mt-10 md:mt-0 md:w-56 flex-shrink-0">
            <div className="gr-card p-6 sticky top-20 space-y-4">
              <div>
                <h3
                  className="mb-3 text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--text-subtle)' }}
                >
                  Event details
                </h3>
                <dl className="space-y-2 text-sm" style={{ color: 'var(--text-body)' }}>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text)' }}>Venue</dt>
                    <dd>{talk.venue}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text)' }}>Location</dt>
                    <dd>{talk.location}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--text)' }}>Date</dt>
                    <dd>{talk.date}</dd>
                  </div>
                </dl>
              </div>

              {talk.eventUrl && (
                <a
                  href={talk.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gr-btn gr-btn-secondary text-xs w-full justify-center"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={12} strokeWidth={2} />
                  View event page
                </a>
              )}

              {talk.photos.length > 0 && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: 'var(--text-subtle)' }}
                >
                  <Images size={13} strokeWidth={2} />
                  {talk.photos.length} photo{talk.photos.length !== 1 ? 's' : ''}
                </div>
              )}

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                <TalkActions slidesUrl={talk.slidesUrl} talkTitle={talk.title} compact />
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    </>
  )
}
