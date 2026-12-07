import { Helmet } from 'react-helmet-async'

interface SEOProps {
  title?: string
  description?: string
  image?: string
  url?: string
  type?: string
  keywords?: string
  author?: string
  publishedTime?: string
  article?: boolean
}

export function SEO({
  title = 'Yatheesh Konduru - Software Architect & Principal Engineer',
  description = 'Software Architect and Principal Engineer with 15 years building enterprise systems: offline-first React + Electron platforms, micro-frontend architecture, design systems, and large-scale data visualization. Led 15-engineer teams, owned architecture and technology-stack decisions, and stayed accountable for delivery. Open to remote roles with EU timezone overlap.',
  image = '/og-image.png',
  url = 'https://yk0.in',
  type = 'website',
  keywords = 'Software Architect, Principal Engineer, Staff Engineer, Frontend Architect, Architecture Leadership, Technology Strategy, React, TypeScript, Electron, Micro-Frontends, Design Systems, Offline-First Applications, Data Visualization, Enterprise Frontend, Remote EU',
  author = 'Yatheesh Konduru',
  publishedTime,
  article = false
}: SEOProps) {
  const fullTitle = title.includes('Yatheesh') ? title : `${title} | Yatheesh Konduru`
  const fullUrl = url.startsWith('http') ? url : `https://yk0.in${url}`
  
  // Structured Data for Person (JSON-LD)
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Yatheesh Konduru",
    "jobTitle": "Software Architect / Principal Engineer",
    "description": "Software Architect and Principal Engineer with 15 years building enterprise systems: offline-first React + Electron platforms, micro-frontend architecture, design systems, and large-scale data visualization.",
    "url": "https://yk0.in",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bangalore",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.linkedin.com/in/yatheeshkonduru/",
      "https://github.com/0yk0"
    ],
    "knowsAbout": [
      "Software Architecture",
      "Software Architecture Patterns",
      "Frontend Architecture",
      "Micro-Frontend Architecture",
      "Design Systems",
      "Offline-First Applications",
      "React",
      "TypeScript",
      "Electron",
      "Web Performance",
      "Data Visualization",
      "Accessibility",
      "Technology Strategy",
      "GenAI-Assisted Software Development"
    ],
    "hasOccupation": {
      "@type": "Occupation",
      "name": "Software Architect",
      "occupationLocation": {
        "@type": "Place",
        "name": "Bangalore, India"
      },
      "experienceRequirements": {
        "@type": "OccupationalExperienceRequirements",
        "monthsOfExperience": 180
      }
    }
  }

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Yatheesh Konduru Portfolio",
    "description": "Architecture writing and selected work from Yatheesh Konduru — software architecture, system design, and enterprise frontend engineering",
    "url": "https://yk0.in",
    "author": {
      "@type": "Person",
      "name": "Yatheesh Konduru"
    },
    "inLanguage": "en-US"
  }

  // Article Schema (for blog posts)
  const articleSchema = article && publishedTime ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": title,
    "description": description,
    "author": {
      "@type": "Person",
      "name": author
    },
    "datePublished": publishedTime,
    "url": fullUrl,
    "image": image,
    "publisher": {
      "@type": "Person",
      "name": "Yatheesh Konduru"
    }
  } : null

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <meta name="googlebot" content="index, follow" />
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph - Essential for LinkedIn, Facebook sharing */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="Yatheesh Konduru Portfolio" />
      <meta property="og:locale" content="en_US" />
      
      {/* Twitter Card - Important for Twitter/X sharing */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:site" content="@yatheeshkonduru" />
      <meta name="twitter:creator" content="@yatheeshkonduru" />
      
      {/* LinkedIn specific */}
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      
      {/* Article metadata */}
      {article && publishedTime && (
        <>
          <meta property="article:published_time" content={publishedTime} />
          <meta property="article:author" content={author} />
        </>
      )}
      
      {/* Structured Data - Critical for LLMs and Google */}
      <script type="application/ld+json">
        {JSON.stringify(personSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(websiteSchema)}
      </script>
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}
    </Helmet>
  )
}
