/**
 * Talk data registry.
 *
 * To add a new talk:
 *  1. Copy assets (photos + PDF) into  public/talks/<your-talk-id>/
 *  2. Add a new entry to the `talks` array below.
 *  3. That's it — the Talks page picks it up automatically.
 */
import type { Talk } from './talks.ts'

const talks: Talk[] = [
  {
    id: 'designing_for_10x_growth',
    slug: 'designing-for-10x-growth',
    title: 'Designing for 10x Growth Without Over-Engineering Today',
    venue: 'Venue to be announced',
    location: 'Bengaluru, India',
    date: 'Date to be announced',
    status: 'upcoming',
    description:
      'Tenfold growth rarely breaks your servers — it breaks your teams. Capacity you can buy; coordination you cannot. ' +
      'This talk replaces "design for scale" advice with a test you can run on a proposal in ten minutes: can we ' +
      'retrofit this later, and how far does the decision spread? Almost everything is deferrable. The exceptions — ' +
      'identity, ownership, stable IDs, event history — are the ones you cannot reconstruct afterwards, and they are ' +
      'the ones that look like no feature shipped. ' +
      'It covers when to build them, how to get them funded when they compete with visible work, and five rules for ' +
      'building modular enough that later features fit, without building a framework nobody asked for.',
    // The deck lives in a gitignored folder until the talk is confirmed and published.
    // In dev it resolves locally; production shows no Present button rather than a 404.
    presentUrl: import.meta.env.DEV ? '/talks/upcoming/designing-for-10x/index.html' : undefined,
    photos: [],
  },
  {
    id: 'react_meetup_101',
    slug: 'is-your-web-app-ready-for-ai',
    title: 'Is Your Web App Ready for AI?',
    venue: 'ReactJS Bangalore — React Meetup #101',
    location: 'WeWork Roshni Tech Hub, Bengaluru',
    date: 'April 11, 2026',
    description:
      'AI assistants like ChatGPT, Perplexity, and Claude are increasingly the first place users go for answers — ' +
      'and they cite websites directly in their responses. But most React apps are invisible to these models: ' +
      'client-rendered markup, missing semantic structure, and no machine-readable metadata mean your content ' +
      'never makes it into the answer. ' +
      'This talk covers the practical steps to make your web app AI-readable: semantic HTML and landmark roles, ' +
      'structured data (JSON-LD / schema.org), server-side or static rendering for crawlability, ' +
      'llms.txt for model discovery, and writing content in the clear, factual style that AI models ' +
      'can confidently quote. Delivered at React Meetup #101 at WeWork Roshni Tech Hub, Bengaluru.',
    slidesUrl: '/talks/react_meetup_101/meetup_talk.pdf',
    eventUrl: 'https://www.meetup.com/reactjs-bangalore/events/313809507/',
    photos: [
      { src: '/talks/react_meetup_101/CBS07620.jpg',        alt: 'On stage at React Meetup #101' },
      { src: '/talks/react_meetup_101/CBS07621.jpg',        alt: 'Presenting slide deck to the audience' },
      { src: '/talks/react_meetup_101/CBS07719.jpg',        alt: 'Mid-talk at React Meetup #101' },
      { src: '/talks/react_meetup_101/20260411_162409.jpg', alt: 'Audience at React Meetup #101' },
      { src: '/talks/react_meetup_101/20260411_165242.jpg', alt: 'Networking after the talk' },
    ],
    references: [
      {
        label: 'Schema.org',
        url: 'https://schema.org/',
        description: 'Vocabulary for structured data markup — used by search engines and AI models to understand page content.',
      },
      {
        label: 'AI EYE Inspector',
        url: 'https://aieye.yk0.in/',
        description: 'See your webpage the way AI does — inspect how AI crawlers and assistants read your site.',
      },
      {
        label: 'llms.txt specification',
        url: 'https://llmstxt.org/',
        description: 'A proposed standard for helping LLMs discover and use the content of a website.',
      },
    ],
  },
]

export function getAllTalks(): Talk[] {
  return talks
}

export function getTalkBySlug(slug: string): Talk | undefined {
  return talks.find((t) => t.slug === slug)
}
