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
  title = 'Yatheesh Konduru - UI Architect & Principal Frontend Engineer', 
  description = 'Experienced UI Architect and Principal Frontend Engineer specializing in enterprise-grade frontend systems, offline-first React + Electron applications, micro-frontend architecture, design systems, and large-scale data visualization. 10+ years building scalable web applications for enterprise teams.',
  image = '/og-image.png',
  url = 'https://yk0.in',
  type = 'website',
  keywords = 'UI Architect, Principal Frontend Engineer, React Developer, Electron Developer, Micro-Frontends, Design Systems, Frontend Architecture, TypeScript Expert, Enterprise Frontend, Offline-First Applications, Data Visualization, Web Performance, GenAI Frontend Development',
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
    "jobTitle": "UI Architect / Principal Frontend Engineer",
    "description": "UI Architect specializing in enterprise-grade frontend systems, React + Electron applications, micro-frontends, and design systems with 10+ years of experience",
    "url": "https://yk0.in",
    "sameAs": [
      "https://www.linkedin.com/in/yatheeshkonduru/",
      "https://github.com/yatheeshkonduru"
    ],
    "knowsAbout": [
      "React",
      "TypeScript",
      "Electron",
      "Micro-Frontend Architecture",
      "Design Systems",
      "Frontend Performance Optimization",
      "Data Visualization",
      "Offline-First Applications",
      "UI Architecture",
      "Web Development",
      "JavaScript",
      "GenAI Frontend Development"
    ],
    "alumniOf": {
      "@type": "Organization",
      "name": "Software Engineering"
    },
    "hasOccupation": {
      "@type": "Occupation",
      "name": "UI Architect",
      "occupationLocation": {
        "@type": "Place",
        "name": "Remote / Global"
      },
      "estimatedSalary": {
        "@type": "MonetaryAmount",
        "currency": "USD",
        "value": {
          "@type": "QuantitativeValue",
          "minValue": 150000,
          "maxValue": 250000,
          "unitText": "YEAR"
        }
      },
      "experienceRequirements": {
        "@type": "OccupationalExperienceRequirements",
        "monthsOfExperience": 120
      }
    }
  }

  // Website Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Yatheesh Konduru Portfolio",
    "description": "Professional portfolio showcasing frontend architecture, React development, and UI engineering expertise",
    "url": "https://yk0.in",
    "author": {
      "@type": "Person",
      "name": "Yatheesh Konduru"
    },
    "inLanguage": "en-US"
  }

  // Professional Service Schema
  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Yatheesh Konduru - Frontend Architecture Consulting",
    "description": "Expert frontend architecture consulting for enterprise applications",
    "provider": {
      "@type": "Person",
      "name": "Yatheesh Konduru"
    },
    "serviceType": "Frontend Architecture & UI Engineering",
    "areaServed": "Global"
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
      <script type="application/ld+json">
        {JSON.stringify(professionalServiceSchema)}
      </script>
      {articleSchema && (
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      )}
    </Helmet>
  )
}
