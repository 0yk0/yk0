import type { BlogPost } from '../types/blog'

// Manual blog post definitions with frontmatter
// In production, you could use a build-time script to auto-generate this
const blogPosts: BlogPost[] = [
  {
    slug: 'are-you-loggedout-yet',
    title: 'Are You Logged Out Yet?',
    description: 'JWTs are stateless by design, which means deleting a token on logout doesn\'t actually invalidate it. Learn why JWT logout is different from session-based logout, the security implications, and the patterns production systems use to achieve secure token revocation.',
    date: '2026-06-07',
    tags: ['Authentication', 'OAuth', 'cybersecurity', 'jwt', 'Authorization'],
    readingTime: 10
  },
  {
    slug: 'a-story-of-a-button',
    title: 'The Existential Crisis of a Button',
    description: 'A comedic yet insightful journey into the life of a button, as told by a Principal Front-End Engineer who has seen too many states, props, and accessibility audits.',
    date: '2026-04-15',
    tags: ['Frontend Engineering', 'UI Architecture', 'React', 'Accessibility', 'Humor'],
    readingTime: 10
  },
  {
    slug: 'ui-architecture-bridge-designers-and-devs',
    title: 'UI Architecture as a Bridge Between Designers and Developers',
    description: 'Exploring how UI architecture aligns design vision with engineering execution, with real-world examples and insights from a Principal Front-End Engineer',
    date: '2026-04-14',
    tags: ['UI Architecture', 'Design Systems', 'Scalability', 'Enterprise'],
    readingTime: 13
  },
  {
    slug: 'offline-first-react-electron-apps',
    title: 'Building Offline-First React + Electron Applications',
    description: 'Deep dive into architecting hybrid desktop applications that work seamlessly offline. Learn about IndexedDB, data sync strategies, and conflict resolution in enterprise environments.',
    date: '2026-03-10',
    tags: ['React', 'Electron', 'Offline-First', 'Architecture'],
    readingTime: 12
  },
  {
    slug: 'micro-frontend-architecture-guide',
    title: 'Micro-Frontend Architecture: From Monolith to Modular',
    description: 'A comprehensive guide to transitioning from monolithic React apps to micro-frontends. Covers Module Federation, shared dependencies, deployment strategies, and team organization.',
    date: '2026-02-20',
    tags: ['Architecture', 'Micro-Frontends', 'Module Federation', 'React'],
    readingTime: 15
  },
  {
    slug: 'enterprise-design-system-governance',
    title: 'Design System Governance at Enterprise Scale',
    description: 'How to build and maintain design systems that scale across multiple teams and products. Includes component versioning, breaking change management, and adoption strategies.',
    date: '2026-02-05',
    tags: ['Design Systems', 'Enterprise', 'Component Library', 'Governance'],
    readingTime: 10
  },
  {
    slug: 'frontend-performance-optimization',
    title: 'Frontend Performance: Beyond the Basics',
    description: 'Advanced performance optimization techniques for large-scale React applications. Web Workers, virtual scrolling, code splitting strategies, and performance budgets in CI/CD.',
    date: '2026-01-15',
    tags: ['Performance', 'React', 'Optimization', 'Web Vitals'],
    readingTime: 14
  },
  {
    slug: 'data-visualization-at-scale',
    title: 'Building High-Performance Data Visualizations',
    description: 'Rendering 100K+ data points in React without sacrificing performance. Canvas vs SVG trade-offs, D3.js integration patterns, and real-time data streaming.',
    date: '2025-12-20',
    tags: ['Data Visualization', 'D3.js', 'Performance', 'Canvas'],
    readingTime: 11
  },
  {
    slug: 'client-side-caching-cost-control',
    title: 'Client-Side Caching: From Performance Optimization to Cost Control',
    description: 'How strategic client-side caching can eliminate millions of unnecessary API calls and dramatically reduce cloud infrastructure costs in enterprise applications.',
    date: '2024-03-05',
    tags: ['Performance', 'Cost Optimization', 'Caching', 'Enterprise', 'Azure'],
    readingTime: 18
  },
  {
    slug: 'genai-frontend-engineering',
    title: 'GenAI-Assisted Frontend Development: Practical Applications',
    description: 'Exploring how Large Language Models and AI-powered tools are transforming frontend development workflows, from code generation to automated testing.',
    date: '2024-02-10',
    tags: ['GenAI', 'AI', 'Developer Tools', 'Productivity'],
    readingTime: 16
  },
  {
    slug: 'ui-architecture-principles',
    title: 'Principles of Scalable UI Architecture',
    description: 'Core architectural principles and patterns for building frontend systems that scale across teams, features, and years of evolution.',
    date: '2024-01-20',
    tags: ['Architecture', 'Best Practices', 'Design Patterns', 'Enterprise'],
    readingTime: 15
  }
]

export function getAllPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug)
}

// Get the MDX content component for a blog post
export async function getPostContent(slug: string): Promise<React.ComponentType | null> {
  try {
    const module = await import(`../content/blog/${slug}.mdx`)
    return module.default
  } catch (error) {
    console.error(`Failed to load blog post: ${slug}`, error)
    return null
  }
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}
