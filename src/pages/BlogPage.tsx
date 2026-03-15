import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { BlogCard } from '../components/blog/BlogCard'
import { SearchBar } from '../components/blog/SearchBar'
import { TagFilter } from '../components/blog/TagFilter'
import { SEO } from '../components/seo/SEO'
import { getAllPosts, getAllTags, searchPosts, getPostsByTag } from '../lib/blog'

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTag, setSelectedTag] = useState<string | null>(null)

  const allPosts = getAllPosts()
  const allTags = getAllTags()

  const filteredPosts = useMemo(() => {
    let posts = allPosts

    if (searchQuery) {
      posts = searchPosts(searchQuery)
    }

    if (selectedTag) {
      posts = getPostsByTag(selectedTag)
    }

    return posts
  }, [searchQuery, selectedTag, allPosts])

  return (
    <>
      <SEO 
        title="Blog"
        description="Articles about UI architecture, React, Electron, micro-frontends, design systems, and enterprise frontend engineering"
      />
      <main>
        <div className="container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <header>
              <h1 id="blog-heading" className="text-5xl font-bold text-[var(--text-primary)] mb-4">
                Blog
              </h1>
              <p className="text-xl text-[var(--text-secondary)] mb-12 max-w-3xl leading-relaxed">
                Thoughts on UI architecture, system design, enterprise frontend challenges, 
                and practical solutions to complex problems that don't have textbook answers.
              </p>
            </header>

            <section aria-label="Search and filter posts">
              <div className="mb-8">
                <SearchBar 
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search posts by title, description, or tags..."
                />
              </div>

              <div className="mb-12">
                <TagFilter 
                  tags={allTags}
                  selectedTag={selectedTag}
                  onSelectTag={setSelectedTag}
                />
              </div>
            </section>

            <section aria-labelledby="blog-heading">
              {filteredPosts.length === 0 ? (
                <p className="text-center py-20 text-2xl text-[var(--text-secondary)]">
                  No posts found matching your criteria.
                </p>
              ) : (
                <ul role="list" className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredPosts.map((post, index) => (
                    <motion.li
                      key={post.slug}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                    >
                      <BlogCard post={post} />
                    </motion.li>
                  ))}
                </ul>
              )}
            </section>
          </motion.div>
        </div>
      </main>
    </>
  )
}
