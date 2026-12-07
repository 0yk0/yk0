export interface TalkPhoto {
  src: string
  alt: string
}

export interface TalkReference {
  label: string
  url: string
  description?: string
}

export type TalkStatus = 'upcoming' | 'delivered'

export interface Talk {
  id: string
  /** URL-safe slug used in /talks/:slug */
  slug: string
  title: string
  venue: string
  location: string
  date: string
  description: string
  /** Set to 'upcoming' for announced-but-not-yet-delivered talks. Defaults to 'delivered'. */
  status?: TalkStatus
  /** Path to the slides PDF — should live in public/talks/<id>/ */
  slidesUrl?: string
  /** Path to a live HTML deck (its own page) opened in a new tab to present */
  presentUrl?: string
  /** Optional link to the event page (Meetup, Luma, etc.) */
  eventUrl?: string
  photos: TalkPhoto[]
  /** Optional reference links shown on the talk detail page */
  references?: TalkReference[]
}

export { getAllTalks, getTalkBySlug } from './talksData.ts'
