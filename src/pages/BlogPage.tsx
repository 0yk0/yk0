import { motion } from 'framer-motion'
import { BlogCard } from '../components/blog/BlogCard'
import { SEO } from '../components/seo/SEO'
import { getAllPosts } from '../lib/blog'

export function BlogPage() {
  const allPosts = getAllPosts()

  return (
    <>
      <SEO 
        title="Blog"
        description="Articles about UI architecture, React, Electron, micro-frontends, design systems, and enterprise frontend engineering"
      />
      <main>
        <div className="px-5 py-8 md:px-16 md:py-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="max-w-6xl mx-auto"
          >
            <header className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:mb-12 md:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
                Writing
              </p>
              <h1 id="blog-heading" className="mb-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Blog
              </h1>
              <p className="max-w-3xl text-sm font-light leading-7 text-gray-300 md:text-lg">
                Thoughts on UI architecture, system design, enterprise frontend challenges, 
                and practical solutions to complex problems.
              </p>
            </header>

            <section aria-labelledby="blog-heading">
              {allPosts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-lg text-gray-500">
                    No posts available.
                  </p>
                </div>
              ) : (
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04]">
                  <ul role="list" className="divide-y divide-white/5">
                    {allPosts.map((post, index) => (
                      <motion.li
                        key={post.slug}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                      >
                        <BlogCard post={post} />
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
          </motion.div>
        </div>
      </main>
    </>
  )
}
