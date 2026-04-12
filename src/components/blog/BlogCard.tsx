import { Link } from 'react-router-dom'
import { FileText } from 'lucide-react'
import { formatDate } from '../../lib/blog'
import type { BlogPost } from '../../types/blog'
import { motion } from 'framer-motion'

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  const fileName = `${post.slug}.md`

  return (
    <Link to={`/blog/${post.slug}`} className="block">
      <motion.article 
        className="group cursor-pointer rounded-xl border border-transparent px-4 py-4 transition-all duration-200 hover:border-white/10 hover:bg-white/5 sm:p-4"
        whileHover={{ x: 2 }}
        transition={{ duration: 0.15 }}
      >
        <div className="flex items-start gap-3">
          {/* File Icon */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-400/30 group-hover:border-blue-400/50 transition-colors">
              <FileText size={20} className="text-blue-400" strokeWidth={1.5} />
            </div>
          </div>

          {/* File Details */}
          <div className="flex-1 min-w-0">
            {/* File Name */}
            <h3 className="mb-0.5 truncate text-sm font-medium text-white transition-colors group-hover:text-blue-400">
              {fileName}
            </h3>
            
            {/* Description */}
            <p className="mb-2 line-clamp-2 text-xs leading-5 text-gray-500 sm:line-clamp-1">
              {post.description}
            </p>

            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-gray-600 sm:gap-3">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              {post.readingTime && (
                <>
                  <span>•</span>
                  <span>{post.readingTime} min</span>
                </>
              )}
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}
