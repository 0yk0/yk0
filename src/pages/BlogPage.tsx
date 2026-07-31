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
        description="Articles about UI architecture, React, Electron, micro-frontends, design systems, and enterprise frontend engineering"
      />

      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#FCE7F3', color: '#9d174d', border: '1px solid #EC4899' }}
          >
            <BookOpen size={13} />
            Blog
          </div>

          <h1
            className="mb-3 text-3xl md:text-4xl lg:text-5xl font-extrabold"
            style={{ color: 'var(--text)' }}
          >
            Blog
          </h1>
          <p className="mb-12 text-base" style={{ color: 'var(--text-muted)' }}>
            {allPosts.length} articles on UI architecture, frontend systems, and engineering craft
          </p>

          {allPosts.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>No posts yet. Check back soon.</p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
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
