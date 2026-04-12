import { formatDate } from '../../lib/blog.ts'
import type { BlogPost } from '../../types/blog'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { Clock } from 'lucide-react'
import { track } from '../../lib/analytics.ts'

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const rippleNavigate = useRippleNavigate()

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    track('blog_post_click', { slug: post.slug, title: post.title })
    const rect = e.currentTarget.getBoundingClientRect()
    rippleNavigate(`/blog/${post.slug}`, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
  }

  return (
    <a
      href={`/blog/${post.slug}`}
      onClick={handleClick}
      className="group block py-5"
      style={{
        textDecoration: 'none',
        borderBottom: '1px solid var(--gr-tan)',
      }}
    >
      <h2
        className="mb-1 text-base font-bold leading-snug transition-colors group-hover:underline"
        style={{
          fontFamily: 'Georgia, serif',
          color: 'var(--gr-link)',
        }}
      >
        {post.title}
      </h2>

      <p className="mb-2 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
        {post.description}
      </p>

      <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--gr-mocha)' }}>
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
        <span>·</span>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="gr-tag">{tag}</span>
          ))}
        </div>
      </div>
    </a>
  )
}
