export interface BlogPost {
  slug: string
  title: string
  description: string
  date: string
  tags: string[]
  image?: string
  readingTime?: number
  content?: string
}

export interface BlogFrontmatter {
  title: string
  description: string
  date: string
  tags: string[]
  image?: string
}

export interface Project {
  id: string
  name: string
  description: string
  tech?: string[]
  link?: string
  github?: string
}
