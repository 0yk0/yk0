# Yatheesh Konduru - Portfolio & Blog

A modern, dark mode-focused portfolio website and blog built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Multi-page Navigation**: Home, Projects, Blog with React Router
- **Dark/Light Theme Toggle**: User-preferred theme with localStorage persistence
- **MDX Blog Support**: Write blog posts in Markdown with React components
- **Search & Filtering**: Search posts by keywords and filter by tags
- **Smooth Animations**: Framer Motion for engaging user experience
- **SEO Optimized**: Meta tags, Open Graph, and semantic HTML
- **Fully Responsive**: Mobile-first design with Tailwind CSS
- **Type-Safe**: Full TypeScript coverage

## 🛠️ Tech Stack

- **React 19.2.4** - UI framework
- **TypeScript** - Type safety
- **Vite 8.0.0** - Build tool and dev server
- **Tailwind CSS 4.2.1** - Styling
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **MDX** - Markdown blog posts with React components
- **React Helmet Async** - SEO meta tags

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🎨 Color Palette

- **color-1**: `#EBE5E5` - Primary text (light mode)
- **color-2**: `#101010` - Background (dark mode)
- **color-3**: `#656464` - Accent
- **color-4**: `#848483` - Secondary text
- **color-5**: `#7D7C7C` - Border
- **color-6**: `#8C8484` - Tertiary

## 📝 Adding Blog Posts

1. Create a new `.mdx` file in `src/content/blog/`
2. Add frontmatter metadata:

```mdx
---
title: "Your Post Title"
description: "Post description for SEO"
date: "2026-03-15"
tags: ["React", "TypeScript"]
image: "/images/blog/post-image.png" # Optional
---

# Your Post Content

Write your content here...
```

3. Add the post to the blog utilities in `src/lib/blog.ts`

## 🚀 Deployment to Vercel

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and configure build settings
4. Deploy!

### Manual CLI Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📂 Project Structure

```
src/
├── components/
│   ├── layout/         # Header, Footer, Layout
│   ├── sections/       # Hero, Projects, Contact
│   ├── blog/          # Blog components
│   ├── ui/            # Reusable UI components
│   └── seo/           # SEO component
├── pages/             # Route pages
├── hooks/             # Custom hooks (theme)
├── lib/               # Utilities (blog functions)
├── types/             # TypeScript types
└── content/blog/      # MDX blog posts
```

## 🎯 Customization

### Update Personal Info

- Edit `src/components/sections/Hero.tsx` for bio
- Update `src/components/layout/Footer.tsx` for social links
- Modify `src/components/sections/Projects.tsx` for your projects

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --color-1: #YourColor;
  /* ... */
}
```

### Add New Pages

1. Create page component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/layout/Header.tsx`

## 🔍 SEO & Discoverability

This portfolio is **highly optimized** for search engines and LLMs (ChatGPT, Claude, Perplexity) to help recruiters find you:

### SEO Features Implemented

✅ **Structured Data (JSON-LD)**:
- Person schema with job title, skills, and experience
- Website schema for portfolio recognition
- Professional service schema
- Article schema for all blog posts

✅ **Comprehensive Meta Tags**:
- Primary meta tags (title, description, keywords, author)
- Open Graph tags (Facebook, LinkedIn sharing)
- Twitter Card metadata (Twitter/X sharing)
- Article metadata for blog posts
- Canonical URLs to prevent duplicate content

✅ **Search Engine Files**:
- `robots.txt` - Welcomes all major search engines and AI crawlers
- `sitemap.xml` - Complete site map with all pages and blog posts
- Proper crawl directives for GoogleBot, BingBot, GPTBot, etc.

✅ **LLM-Friendly Content**:
- Semantic HTML structure
- Rich keywords: "UI Architect", "Principal Frontend Engineer", "React Expert", etc.
- Detailed descriptions and technical depth
- Professional experience clearly stated (10+ years)

✅ **Recruiter-Optimized**:
- Job title clearly stated in all metadata
- Skills listed in structured data
- LinkedIn profile linked in schema
- Salary range expectations in occupational data
- Location flexibility (Remote/Global)

### After Deployment Checklist

1. **Submit to Google Search Console**:
   - Go to https://search.google.com/search-console
   - Add property for `yk0.in`
   - Submit sitemap: `https://yk0.in/sitemap.xml`
   - Request indexing for homepage

2. **Submit to Bing Webmaster Tools**:
   - Go to https://www.bing.com/webmasters
   - Add site `yk0.in`
   - Submit sitemap

3. **Verify Social Media Previews**:
   - LinkedIn: Share your homepage and check preview
   - Twitter: Use Card Validator https://cards-dev.twitter.com/validator
   - Facebook: Use Sharing Debugger https://developers.facebook.com/tools/debug/

4. **Test Rich Results**:
   - Use Google Rich Results Test: https://search.google.com/test/rich-results
   - Enter `https://yk0.in` and verify Person/Website schema

5. **Generate OpenGraph Image** (Recommended):
   - Create `/public/og-image.png` (1200x630px)
   - Include your name, title, and professional headshot
   - Tools: Canva, Figma, or https://www.opengraph.xyz/

### Monitoring & Analytics

Consider adding (optional):
- Google Analytics for traffic tracking
- LinkedIn Insight Tag for recruiter analytics
- Cloudflare Web Analytics (privacy-friendly)

### Keywords Optimized For

The site is optimized for these search terms:
- UI Architect
- Principal Frontend Engineer
- React Developer
- Electron Developer
- Micro-Frontend Architecture
- Design Systems Expert
- Frontend Performance Optimization
- Offline-First Applications
- Enterprise Frontend Developer

## 📄 License

MIT License - feel free to use this as a template for your own portfolio!

## 🤝 Contact

- LinkedIn: [yatheeshkonduru](https://www.linkedin.com/in/yatheeshkonduru/)
- GitHub: [yatheeshkonduru](https://github.com/yatheeshkonduru)
- Portfolio: [yk0.in](https://yk0.in)

---

Built with ❤️ using React + TypeScript + Vite

