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
  /** Team size, ownership, and operating conditions — the scope the work ran at. */
  scope?: string
  /** The architectural call owned, phrased as a decision rather than a feature. */
  decision?: string
  context: string
  challenge: string
  architecture: string
  impact: string[]
  tech: string[]
  link?: string
}
