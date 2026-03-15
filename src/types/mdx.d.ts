// MDX module type definitions
declare module '*.mdx' {
  import type { ComponentType } from 'react'
  
  interface MDXModule {
    default: ComponentType
    frontmatter?: {
      title?: string
      date?: string
      excerpt?: string
      description?: string
      tags?: string[]
      author?: string
      image?: string
    }
  }
  
  const MDXComponent: MDXModule
  export = MDXComponent
}
