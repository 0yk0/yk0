import { formatDate } from '../../lib/blog.ts'
import type { BlogPost } from '../../types/blog'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const rippleNavigate = useRippleNavigate()

  return (
    <article
      style={{ borderBottom: '1px solid var(--gr-tan)' }}
      className="py-6 first:pt-0"
    >
      <a
        href={`/blog/${post.slug}`}
        className="group block"
        style={{ textDecoration: 'none' }}
        onClick={(e) => {
          e.preventDefault()
          const rect = e.currentTarget.getBoundingClientRect()
          rippleNavigate(`/blog/${post.slug}`, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 })
        }}
      >
        <h2
          className="mb-1 text-lg font-bold leading-snug transition-colors group-hover:underline"
          style={{
            fontFamily: 'Georgia, serif',
            color: 'var(--gr-link)',
          }}
        >
          {post.title}
        </h2>
      </a>

      <p className="mb-2 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
        {post.description}
      </p>

      <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--gr-mocha)' }}>
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        {post.readingTime && (
          <>
            <span>·</span>
            <span>{post.readingTime} min read</span>
          </>
        )}
        <span>·</span>
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span key={tag} className="gr-tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}
