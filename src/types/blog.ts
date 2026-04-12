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

export interface Project {
  id: string
  name: string
  summary: string
  role: string
  context: string
  challenge: string
  architecture: string
  impact: string[]
  tech: string[]
  link?: string
}
