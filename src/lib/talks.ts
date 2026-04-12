export interface TalkPhoto {
  src: string
  alt: string
}

export interface Talk {
  id: string
  /** URL-safe slug used in /talks/:slug */
  slug: string
  title: string
  venue: string
  location: string
  date: string
  description: string
  /** Path to the slides PDF — should live in public/talks/<id>/ */
  slidesUrl: string
  /** Optional link to the event page (Meetup, Luma, etc.) */
  eventUrl?: string
  photos: TalkPhoto[]
}

export { getAllTalks, getTalkBySlug } from './talksData.ts'
