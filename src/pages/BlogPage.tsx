import { motion } from 'framer-motion'
import { BlogCard } from '../components/blog/BlogCard.tsx'
import { SEO } from '../components/seo/SEO.tsx'
import { getAllPosts } from '../lib/blog.ts'
import { BookOpen } from 'lucide-react'

export function BlogPage() {
  const allPosts = getAllPosts()

  return (
    <>
      <SEO
        title="Blog"
        description="Articles on software architecture, system design, offline-first platforms, micro-frontends, design systems, and enterprise frontend engineering"
      />

      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--pink mb-4">
            <BookOpen size={13} aria-hidden="true" />
            Blog
          </div>

          <h1 className="mb-4 text-3xl md:text-4xl lg:text-5xl">
            Blog
          </h1>
          <p className="mb-12 text-base" style={{ color: 'var(--ink-muted)' }}>
            {allPosts.length} articles on architecture, system design, and engineering craft
          </p>

          {allPosts.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)' }}>No posts yet. Check back soon.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {allPosts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                >
                  <BlogCard post={post} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </>
  )
}
