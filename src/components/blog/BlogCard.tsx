import { formatDate } from '../../lib/blog.ts'
import type { BlogPost } from '../../types/blog'
import { useRippleNavigate } from '../../hooks/useRippleNavigate.ts'
import { Clock, ArrowRight } from 'lucide-react'
import { track } from '../../lib/analytics.ts'

const tagColorMap: Record<string, string> = {
  'React': 'gr-tag-blue',
  'TypeScript': 'gr-tag-blue',
  'Architecture': 'gr-tag-purple',
  'Performance': 'gr-tag-green',
  'Design Systems': 'gr-tag-pink',
  'Micro-frontends': 'gr-tag-orange',
  'Electron': 'gr-tag-purple',
  'Security': 'gr-tag-red',
  'AI': 'gr-tag-yellow',
  'GenAI': 'gr-tag-yellow',
  'Frontend': 'gr-tag-blue',
  'Caching': 'gr-tag-green',
  'Data Visualization': 'gr-tag-orange',
  'Offline-First': 'gr-tag-green',
  'Testing': 'gr-tag-red',
  'Best Practices': 'gr-tag-purple',
  'Enterprise': 'gr-tag-orange',
}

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
      className="group block gr-card p-6"
      style={{ textDecoration: 'none' }}
    >
      <div className="flex flex-col gap-3">
        <h2 className="text-lg md:text-xl leading-snug">
          <span className="marker">{post.title}</span>
        </h2>

        <p className="text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: 'var(--ink-subtle)' }}>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.readingTime && (
            <>
              <span aria-hidden="true">&middot;</span>
              <span className="inline-flex items-center gap-1">
                <Clock size={12} aria-hidden="true" />
                {post.readingTime} min read
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-1">
          {post.tags.map((tag) => (
            <span key={tag} className={`gr-tag ${tagColorMap[tag] || ''}`}>{tag}</span>
          ))}
          <span className="sketch-read-link inline-flex items-center gap-1 text-xs ml-auto transition-all group-hover:gap-2">
            Read <ArrowRight size={12} aria-hidden="true" />
          </span>
        </div>
      </div>
    </a>
  )
}
