import { motion } from 'framer-motion'
import { BlogCard } from '../components/blog/BlogCard.tsx'
import { SEO } from '../components/seo/SEO.tsx'
import { getAllPosts } from '../lib/blog.ts'
import { PageBreadcrumb } from '../components/ui/PageBreadcrumb.tsx'

export function BlogPage() {
  const allPosts = getAllPosts()

  return (
    <>
      <SEO
        title="Blog"
        description="Articles about UI architecture, React, Electron, micro-frontends, design systems, and enterprise frontend engineering"
      />

      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Blog' }]} />

      <div className="gr-container py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex flex-col md:flex-row md:gap-12">
            {/* Main content */}
            <div className="flex-1 min-w-0">
              <h1
                className="mb-1 text-3xl md:text-4xl font-bold"
                style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
              >
                Blog
              </h1>
              <p
                className="mb-8 text-sm"
                style={{ color: 'var(--gr-mocha)' }}
              >
                {allPosts.length} articles on UI architecture, frontend systems, and engineering craft
              </p>

              {allPosts.length === 0 ? (
                <p style={{ color: 'var(--gr-mocha)' }}>No posts yet. Check back soon.</p>
              ) : (
                <main aria-label="Blog posts">
                  {allPosts.map((post) => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </main>
              )}
            </div>

            {/* Sidebar */}
            <aside className="mt-10 md:mt-0 md:w-56 flex-shrink-0">
              <div
                className="p-5 rounded mb-6"
                style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
              >
                <h3
                  className="mb-3 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  Topics
                </h3>
                <ul className="space-y-1.5">
                  {['React', 'Architecture', 'Performance', 'Design Systems', 'Electron', 'GenAI'].map(
                    (topic) => (
                      <li key={topic} className="text-sm" style={{ color: 'var(--gr-link)' }}>
                        {topic}
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div
                className="p-5 rounded"
                style={{ backgroundColor: 'var(--gr-cream-dark)', border: '1px solid var(--gr-tan)' }}
              >
                <h3
                  className="mb-2 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--gr-mocha)' }}
                >
                  About the author
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--gr-brown-mid)' }}>
                  Yatheesh Konduru is a UI Architect with 10+ years building enterprise React systems.
                </p>
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </>
  )
}
