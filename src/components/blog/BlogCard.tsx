import { Link } from 'react-router-dom'
import { Card } from '../ui/Card'
import { Calendar, Clock } from 'lucide-react'
import { formatDate, generateRandomColor } from '../../lib/blog'
import type { BlogPost } from '../../types/blog'

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const bgColor = post.image ? undefined : generateRandomColor(post.slug)

  return (
    <Link to={`/blog/${post.slug}`} className="block">
      <Card>
        <article>
          {post.image ? (
            <figure>
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            </figure>
          ) : (
            <div 
              className="w-full h-48 rounded-lg mb-4 flex items-center justify-center"
              style={{ backgroundColor: bgColor }}
              aria-hidden="true"
            >
              <span className="text-4xl font-bold text-white opacity-50">
                {post.title.charAt(0)}
              </span>
            </div>
          )}

          <header>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2 hover:opacity-80 transition-opacity">
              {post.title}
            </h3>

            <p className="text-[var(--text-secondary)] mb-4 line-clamp-2">
              {post.description}
            </p>
          </header>

          <ul role="list" className="flex flex-wrap gap-2 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <li key={tag}>
                <span
                  className="text-xs px-2 py-1 bg-[var(--accent)] bg-opacity-20 text-[var(--text-primary)] rounded"
                >
                  {tag}
                </span>
              </li>
            ))}
          </ul>

          <footer className="flex items-center gap-4 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center gap-1">
              <Calendar size={14} aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            {post.readingTime && (
              <span className="flex items-center gap-1">
                <Clock size={14} aria-hidden="true" />
                {post.readingTime} min read
              </span>
            )}
          </footer>
        </article>
      </Card>
    </Link>
  )
}
