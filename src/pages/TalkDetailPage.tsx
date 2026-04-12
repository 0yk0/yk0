import { useParams } from 'react-router-dom'
import { ArrowLeft, MapPin, Calendar, ExternalLink, Images, BookOpen } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { getTalkBySlug } from '../lib/talksData.ts'
import { SEO } from '../components/seo/SEO.tsx'
import { PageBreadcrumb } from '../components/ui/PageBreadcrumb.tsx'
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
          className="mb-4 text-3xl font-bold"
          style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
        >
          Talk Not Found
        </h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--gr-mocha)' }}>
          The talk you're looking for doesn't exist.
        </p>
        <a
          href="/talks"
          onClick={handleBackClick}
          className="inline-flex items-center gap-1 text-sm font-medium"
          style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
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

      <PageBreadcrumb
        crumbs={[{ label: 'Talks', to: '/talks' }, { label: talk.title }]}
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
          {/* Gradient overlay — bottom-to-top dark scrim for text legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.28) 55%, transparent 100%)',
            }}
          />
          {/* Title + meta overlaid at the bottom of the hero */}
          <div className="absolute bottom-0 left-0 right-0 gr-container pb-6 pt-10">
            <h1
              className="text-2xl md:text-4xl font-bold leading-tight mb-2"
              style={{ fontFamily: 'Georgia, serif', color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}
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
      <div className="gr-container py-10 md:py-14">
        <motion.div
          className="flex flex-col md:flex-row md:gap-12"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {/* ── Main column ── */}
          <main className="flex-1 min-w-0">
            {/* Back link */}
            <a
              href="/talks"
              onClick={handleBackClick}
              className="inline-flex items-center gap-1 mb-8 text-xs font-medium"
              style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
            >
              <ArrowLeft size={13} />
              All Talks
            </a>

            {/* Section: About this talk */}
            <section className="mb-10">
              <h2
                className="mb-3 text-xs font-semibold uppercase tracking-widest"
                style={{ color: 'var(--gr-mocha)' }}
              >
                About this talk
              </h2>
              <div style={{ borderTop: '1px solid var(--gr-tan)', paddingTop: '1rem' }}>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: 'var(--gr-brown-mid)' }}
                >
                  {talk.description}
                </p>
              </div>
            </section>

            {/* Section: Photos */}
            {talk.photos.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  Photos from the event
                </h2>
                <div style={{ borderTop: '1px solid var(--gr-tan)', paddingTop: '1rem' }}>
                  <TalkPhotoGrid photos={talk.photos} />
                </div>
              </section>
            )}

            {/* Section: References */}
            {talk.references && talk.references.length > 0 && (
              <section className="mb-10">
                <h2
                  className="mb-3 text-xs font-semibold uppercase tracking-widest"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  Related &amp; Reference Links
                </h2>
                <div style={{ borderTop: '1px solid var(--gr-tan)', paddingTop: '1rem' }}>
                  <ul className="space-y-4">
                    {talk.references.map((ref) => (
                      <li key={ref.url} className="flex items-start gap-3">
                        <BookOpen
                          size={14}
                          strokeWidth={2}
                          className="mt-0.5 flex-shrink-0"
                          style={{ color: 'var(--gr-mocha)' }}
                        />
                        <div>
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm font-medium hover:underline"
                            style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
                          >
                            {ref.label}
                            <ExternalLink size={11} strokeWidth={2} className="inline ml-1 opacity-60" />
                          </a>
                          {ref.description && (
                            <p className="mt-0.5 text-xs leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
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
          <aside className="mt-10 md:mt-0 md:w-52 flex-shrink-0">
            {/* Metadata card */}
            <div
              className="p-5 rounded sticky top-20 space-y-4"
              style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
            >
              <div>
                <h3
                  className="mb-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  Event details
                </h3>
                <dl className="space-y-1.5 text-xs" style={{ color: 'var(--gr-brown-mid)' }}>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--gr-brown)' }}>Venue</dt>
                    <dd>{talk.venue}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--gr-brown)' }}>Location</dt>
                    <dd>{talk.location}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold" style={{ color: 'var(--gr-brown)' }}>Date</dt>
                    <dd>{talk.date}</dd>
                  </div>
                </dl>
              </div>

              {talk.eventUrl && (
                <a
                  href={talk.eventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium w-full justify-center py-2 rounded transition-colors"
                  style={{
                    color: 'var(--gr-link)',
                    border: '1px solid var(--gr-tan)',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gr-link)' }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'var(--gr-tan)' }}
                >
                  <ExternalLink size={12} strokeWidth={2} />
                  View event page
                </a>
              )}

              {/* Photo count chip */}
              {talk.photos.length > 0 && (
                <div
                  className="flex items-center gap-1.5 text-xs"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  <Images size={13} strokeWidth={2} />
                  {talk.photos.length} photo{talk.photos.length !== 1 ? 's' : ''}
                </div>
              )}

              {/* Slides actions */}
              <div style={{ borderTop: '1px solid var(--gr-tan)', paddingTop: '1rem' }}>
                <TalkActions slidesUrl={talk.slidesUrl} talkTitle={talk.title} compact />
              </div>
            </div>
          </aside>
        </motion.div>
      </div>
    </>
  )
}
