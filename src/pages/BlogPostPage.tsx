import { useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import { getPostBySlug, getPostContent, formatDate, getAllPosts } from '../lib/blog.ts'
import { SEO } from '../components/seo/SEO.tsx'
import { useEffect, useState, useRef } from 'react'
import { MDXProvider } from '@mdx-js/react'
import { useMDXComponents } from '../components/MDXComponents.tsx'
import { PageBreadcrumb } from '../components/ui/PageBreadcrumb.tsx'
import { useRippleNavigate } from '../hooks/useRippleNavigate.ts'
import { track } from '../lib/analytics.ts'

// ── Reading progress bar ─────────────────────────────────────────
function ReadingProgressBar() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function onScroll() {
      const el = document.documentElement
      const scrolled = el.scrollTop
      const total = el.scrollHeight - el.clientHeight
      setProgress(total > 0 ? Math.min(100, (scrolled / total) * 100) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: `${progress}%`,
        height: '3px',
        background: 'var(--gr-green)',
        zIndex: 9999,
        transition: 'width 0.1s linear',
        pointerEvents: 'none',
      }}
    />
  )
}

// ── Content skeleton ─────────────────────────────────────────────
function ArticleSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading article">
      {[100, 90, 95, 80, 100, 85, 70, 92].map((w, i) => (
        <div
          key={i}
          className="mb-3 rounded animate-pulse"
          style={{
            height: i === 0 ? '1.5rem' : '0.9rem',
            width: `${w}%`,
            background: 'var(--gr-tan)',
            marginTop: i === 0 ? '0' : undefined,
          }}
        />
      ))}
      <div className="mt-6 mb-3 rounded animate-pulse" style={{ height: '1.25rem', width: '55%', background: 'var(--gr-tan)' }} />
      {[100, 88, 75, 95, 60].map((w, i) => (
        <div
          key={`b${i}`}
          className="mb-3 rounded animate-pulse"
          style={{ height: '0.9rem', width: `${w}%`, background: 'var(--gr-tan)' }}
        />
      ))}
    </div>
  )
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined
  const [state, setState] = useState<{
    content: React.ComponentType | null
    isLoading: boolean
  }>({ content: null, isLoading: true })
  const components = useMDXComponents({})
  const rippleNavigate = useRippleNavigate()
  const articleRef = useRef<HTMLElement>(null)

  // Prev / next posts
  const allPosts = getAllPosts()
  const currentIndex = allPosts.findIndex((p) => p.slug === slug)
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null

  function handleRippleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  // Track blog post view on slug change
  useEffect(() => {
    if (post) track('blog_post_view', { slug: post.slug, title: post.title })
  }, [slug]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!slug) return

    setState({ content: null, isLoading: true })
    let cancelled = false

    getPostContent(slug)
      .then((component) => {
        if (!cancelled) {
          setState({ content: component, isLoading: false })
        }
      })
      .catch(() => {
        if (!cancelled) {
          setState({ content: null, isLoading: false })
        }
      })

    return () => {
      cancelled = true
    }
  }, [slug])

  const { content: Content, isLoading } = state

  if (!post) {
    return (
      <div className="gr-container py-20 text-center">
        <h1
          className="mb-4 text-3xl font-bold"
          style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
        >
          Post Not Found
        </h1>
        <p className="mb-8 text-sm" style={{ color: 'var(--gr-mocha)' }}>
          The blog post you&apos;re looking for doesn&apos;t exist.
        </p>
        <a
          href="/blog"
          onClick={(e) => handleRippleClick(e, '/blog')}
          className="gr-btn gr-btn-primary text-xs"
          style={{ textDecoration: 'none' }}
        >
          <ArrowLeft size={13} />
          Back to Blog
        </a>
      </div>
    )
  }

  return (
    <>
      <ReadingProgressBar />

      <SEO
        title={post.title}
        description={post.description}
        image={post.image}
        url={`/blog/${post.slug}`}
        type="article"
        article={true}
        publishedTime={post.date}
        keywords={`${post.tags.join(', ')}, Frontend Development, Web Development, React, TypeScript`}
      />

      <PageBreadcrumb crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />

      <div className="gr-container py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:gap-12">
          {/* Article */}
          <article ref={articleRef} className="flex-1 min-w-0">
            {/* Back link */}
            <a
              href="/blog"
              onClick={(e) => handleRippleClick(e, '/blog')}
              className="inline-flex items-center gap-1 mb-6 text-xs font-medium"
              style={{ color: 'var(--gr-link)', textDecoration: 'none' }}
            >
              <ArrowLeft size={13} />
              Back to Blog
            </a>

            {/* Article header */}
            <header className="mb-8" style={{ borderBottom: '1px solid var(--gr-tan)', paddingBottom: '1.5rem' }}>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {post.tags.map((tag) => (
                  <span key={tag} className="gr-tag">{tag}</span>
                ))}
              </div>
              <h1
                className="mb-3 text-2xl md:text-3xl font-bold leading-snug"
                style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
              >
                {post.title}
              </h1>
              <p className="mb-4 text-base" style={{ color: 'var(--gr-brown-mid)' }}>
                {post.description}
              </p>
              <div className="flex items-center gap-3 text-xs" style={{ color: 'var(--gr-mocha)' }}>
                <span>By Yatheesh Konduru</span>
                <span>·</span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.readingTime && (
                  <>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} />
                      {post.readingTime} min read
                    </span>
                  </>
                )}
              </div>
            </header>

            {/* MDX content */}
            {isLoading ? (
              <ArticleSkeleton />
            ) : Content ? (
              <MDXProvider components={components}>
                <div className="gr-prose">
                  <Content />
                </div>
              </MDXProvider>
            ) : (
              <p className="text-sm" style={{ color: 'var(--gr-mocha)' }}>
                Failed to load post content. Please try again later.
              </p>
            )}

            {/* Prev / Next navigation */}
            {(prevPost || nextPost) && !isLoading && (
              <nav
                aria-label="Post navigation"
                className="mt-12 pt-8 flex flex-col sm:flex-row gap-4"
                style={{ borderTop: '1px solid var(--gr-tan)' }}
              >
                {prevPost ? (
                  <a
                    href={`/blog/${prevPost.slug}`}
                    onClick={(e) => { track('blog_prev_post_click', { from: slug ?? '', to: prevPost.slug }); handleRippleClick(e, `/blog/${prevPost.slug}`) }}
                    className="flex-1 group block rounded-sm p-4"
                    style={{
                      textDecoration: 'none',
                      border: '1px solid var(--gr-tan)',
                      background: 'var(--gr-cream-dark)',
                    }}
                  >
                    <span className="flex items-center gap-1 text-xs mb-1" style={{ color: 'var(--gr-mocha)' }}>
                      <ArrowLeft size={11} /> Previous
                    </span>
                    <span
                      className="text-sm font-semibold leading-snug group-hover:underline"
                      style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-link)' }}
                    >
                      {prevPost.title}
                    </span>
                  </a>
                ) : <div className="flex-1" />}

                {nextPost ? (
                  <a
                    href={`/blog/${nextPost.slug}`}
                    onClick={(e) => { track('blog_next_post_click', { from: slug ?? '', to: nextPost.slug }); handleRippleClick(e, `/blog/${nextPost.slug}`) }}
                    className="flex-1 group block rounded-sm p-4 text-right"
                    style={{
                      textDecoration: 'none',
                      border: '1px solid var(--gr-tan)',
                      background: 'var(--gr-cream-dark)',
                    }}
                  >
                    <span className="flex items-center justify-end gap-1 text-xs mb-1" style={{ color: 'var(--gr-mocha)' }}>
                      Next <ArrowRight size={11} />
                    </span>
                    <span
                      className="text-sm font-semibold leading-snug group-hover:underline"
                      style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-link)' }}
                    >
                      {nextPost.title}
                    </span>
                  </a>
                ) : <div className="flex-1" />}
              </nav>
            )}
          </article>

          {/* Sidebar */}
          <aside className="mt-10 md:mt-0 md:w-52 flex-shrink-0">
            <div
              className="p-5 rounded sticky top-20"
              style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
            >
              <h3
                className="mb-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--gr-mocha)' }}
              >
                About the author
              </h3>
              <p className="text-xs leading-relaxed mb-4" style={{ color: 'var(--gr-brown-mid)' }}>
                Yatheesh Konduru is a UI Architect &amp; Principal Frontend Engineer with 10+ years
                building enterprise React systems.
              </p>
              <a
                href="/"
                onClick={(e) => handleRippleClick(e, '/')}
                className="gr-btn gr-btn-secondary text-xs w-full text-center block"
                style={{ textDecoration: 'none' }}
              >
                View Profile
              </a>
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}
