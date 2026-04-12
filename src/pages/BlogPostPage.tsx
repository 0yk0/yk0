import { useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getPostBySlug, getPostContent, formatDate } from '../lib/blog.ts'
import { SEO } from '../components/seo/SEO.tsx'
import { useEffect, useState } from 'react'
import { MDXProvider } from '@mdx-js/react'
import { useMDXComponents } from '../components/MDXComponents.tsx'
import { PageBreadcrumb } from '../components/ui/PageBreadcrumb.tsx'
import { useRippleNavigate } from '../hooks/useRippleNavigate.ts'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined
  const [state, setState] = useState<{
    content: React.ComponentType | null
    isLoading: boolean
  }>({ content: null, isLoading: true })
  const components = useMDXComponents({})
  const rippleNavigate = useRippleNavigate()

  function handleRippleClick(e: React.MouseEvent<HTMLAnchorElement>, to: string) {
    e.preventDefault()
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(to, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  useEffect(() => {
    if (!slug) return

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
          The blog post you're looking for doesn't exist.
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

      {/* Breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />

      <div className="gr-container py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:gap-12">
          {/* Article */}
          <article className="flex-1 min-w-0">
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
                    <span>{post.readingTime} min read</span>
                  </>
                )}
              </div>
            </header>

            {/* MDX content */}
            {isLoading ? (
              <p className="text-sm animate-pulse" style={{ color: 'var(--gr-mocha)' }}>
                Loading…
              </p>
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
