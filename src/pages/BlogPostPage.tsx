import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getPostBySlug, getPostContent } from '../lib/blog'
import { SEO } from '../components/seo/SEO'
import { TextEditor } from '../components/blog/TextEditor'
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
        <h1 className="text-4xl font-bold text-white mb-4">
          Post Not Found
        </h1>
        <p className="text-gray-400 mb-8">
          The blog post you're looking for doesn't exist.
        </p>
        <nav aria-label="Return navigation">
          <Link 
            to="/blog"
            className="text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft size={20} aria-hidden="true" />
            Back to Blog
          </Link>
        </nav>
      </main>
    )
  }

  const fileName = `${post.slug}.md`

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
      <TextEditor fileName={fileName} fileType="markdown">
        {isLoading ? (
          <div className="py-12">
            <p className="text-gray-400 animate-pulse">
              Loading content...
            </p>
          </div>
        ) : Content ? (
          <MDXProvider components={components}>
            <div className="blog-content-editor prose prose-invert max-w-none px-1 sm:px-2 md:px-0">
              {/* Post Header */}
              <div className="mb-8 border-b border-gray-700 pb-8">
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-sky-300/80 font-sans">
                  Notes / {post.tags[0] ?? 'Writing'}
                </p>
                <h1 className="mb-3 font-sans text-3xl font-bold text-white md:text-4xl">
                  {post.title}
                </h1>
                <p className="mb-4 max-w-3xl font-sans text-base text-gray-400">
                  {post.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </time>
                  {post.readingTime && (
                    <>
                      <span>•</span>
                      <span>{post.readingTime} min read</span>
                    </>
                  )}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs text-sky-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              {/* MDX Content */}
              <Content />
            </div>
          </MDXProvider>
        ) : (
          <div className="py-12">
            <p className="text-gray-400">
              Failed to load blog post content. Please try again later.
            </p>
          </div>
        )}
      </TextEditor>
    </>
  )
}
