import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, Clock } from 'lucide-react'
import { getPostBySlug, getPostContent, formatDate, generateRandomColor } from '../lib/blog'
import { SEO } from '../components/seo/SEO'
import { useEffect, useState } from 'react'
import { MDXProvider } from '@mdx-js/react'
import { useMDXComponents } from '../components/MDXComponents'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const post = slug ? getPostBySlug(slug) : undefined
  const [state, setState] = useState<{
    content: React.ComponentType | null
    isLoading: boolean
  }>({ content: null, isLoading: true })
  const components = useMDXComponents({})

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
      <main className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold text-[var(--text-primary)] mb-4">
          Post Not Found
        </h1>
        <p className="text-[var(--text-secondary)] mb-8">
          The blog post you're looking for doesn't exist.
        </p>
        <nav aria-label="Return navigation">
          <Link 
            to="/blog"
            className="text-[var(--accent)] hover:opacity-80 transition-opacity inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} aria-hidden="true" />
            Back to Blog
          </Link>
        </nav>
      </main>
    )
  }

  const bgColor = post.image ? undefined : generateRandomColor(post.slug)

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
      <article className="min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Back navigation */}
          <nav aria-label="Return to blog" className="container mx-auto px-4 pt-8 max-w-5xl">
            <Link 
              to="/blog"
              className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-2 mb-8 font-medium"
            >
              <ArrowLeft size={20} aria-hidden="true" />
              Back to Blog
            </Link>
          </nav>

          {/* Hero image */}
          {post.image ? (
            <figure>
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-[500px] object-cover"
              />
            </figure>
          ) : (
            <div 
              className="w-full h-[400px] flex items-center justify-center relative overflow-hidden"
              style={{ backgroundColor: bgColor }}
              aria-hidden="true"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
              <span className="text-9xl font-bold text-white opacity-30 relative z-10">
                {post.title.charAt(0)}
              </span>
            </div>
          )}

          {/* Article content container */}
          <div className="container mx-auto px-4 max-w-4xl">
            <header>
              {/* Metadata */}
              <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)] mt-12 mb-6">
                <span className="flex items-center gap-2">
                  <Calendar size={18} aria-hidden="true" />
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                </span>
                {post.readingTime && (
                  <>
                    <span className="text-[var(--border)]" aria-hidden="true">•</span>
                    <span className="flex items-center gap-2">
                      <Clock size={18} aria-hidden="true" />
                      {post.readingTime} min read
                    </span>
                  </>
                )}
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-[var(--text-primary)] mb-6 leading-tight">
                {post.title}
              </h1>

              <p className="text-xl md:text-2xl text-[var(--text-secondary)] mb-8 leading-relaxed font-light">
                {post.description}
              </p>

              <ul role="list" className="flex flex-wrap gap-2 mb-16 pb-8 border-b border-[var(--border)]">
                {post.tags.map((tag) => (
                  <li key={tag}>
                    <span
                      className="px-4 py-2 bg-[var(--accent)] bg-opacity-10 text-[var(--text-primary)] rounded-full text-sm font-medium hover:bg-opacity-20 transition-all"
                    >
                      {tag}
                    </span>
                  </li>
                ))}
              </ul>
            </header>

            {/* Content */}
            {isLoading ? (
              <div className="py-12">
                <p className="text-[var(--text-secondary)] animate-pulse text-lg">
                  Loading content...
                </p>
              </div>
            ) : Content ? (
              <MDXProvider components={components}>
                <div className="blog-content pb-20">
                  <Content />
                </div>
              </MDXProvider>
            ) : (
              <div className="py-12">
                <p className="text-[var(--text-secondary)] text-lg">
                  Failed to load blog post content. Please try again later.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </article>
    </>
  )
}
