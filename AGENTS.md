# AGENTS.md - Developer Guide for AI Coding Agents

## Project Overview

A **macOS-inspired portfolio website and blog** (desktop UI metaphor with Finder windows, Dock, MenuBar) built with:
- **React 19** + TypeScript — functional components only, no `React.FC`
- **Vite 8** — build tool and dev server (ESM only)
- **Tailwind CSS 4** — v4 syntax (`@import "tailwindcss"`), utility-first, **dark theme hardcoded** (no light mode toggle)
- **React Router DOM 7** — routing
- **Framer Motion 12** — animations
- **MDX 3** — blog content (rehype-prism-plus for syntax highlighting, remark-gfm, remark-frontmatter)
- **lucide-react** — icons

## Commands

```bash
# Development
npm run dev          # Start dev server at http://localhost:5173
npm run preview      # Preview production build locally

# Build & type-check
npm run build        # tsc -b && vite build (outputs to dist/)
tsc -b               # Type-check only, no build
tsc -b --force       # Force full recompile

# Linting
npm run lint         # ESLint all .ts/.tsx files
npm run lint -- --fix  # Auto-fix lint issues

# Testing
# No test framework configured. Suggested additions: Vitest + React Testing Library
# To run a single Vitest test once added:
#   npx vitest run src/path/to/file.test.ts
```

Always run `npm run build` before considering a task complete to catch type errors and build failures.

## Project Structure

```
src/
├── main.tsx              # Entry point — mounts React root
├── App.tsx               # Router + HelmetProvider + all routes
├── index.css             # Global styles (Tailwind v4 import + CSS custom props)
├── components/
│   ├── desktop/          # macOS UI chrome: Desktop, MenuBar, Dock, DesktopIcon, DesktopBackground
│   ├── layout/           # DesktopLayout, EditorLayout, Layout, Sidebar, navigation.ts
│   ├── sections/         # Page content sections (Hero, Projects, etc.)
│   ├── blog/             # Blog-specific components (BlogCard, etc.)
│   ├── ui/               # Primitives: Button, Card, ContactForm, FileIcon
│   ├── seo/              # SEO / Helmet components
│   ├── resume/           # Resume-specific components
│   ├── games/            # Game components
│   └── MDXComponents.tsx # Custom MDX renderer overrides
├── pages/                # Route-level components (AboutPage, BlogPage, etc.)
├── hooks/                # useIsMobile.ts
├── lib/                  # blog.ts — post manifest + helpers (getAllPosts, getPostBySlug, getPostContent, formatDate)
├── types/                # TypeScript types (blog.ts, mdx.d.ts, assets.d.ts)
└── content/blog/         # MDX blog post files (slug.mdx)
```

## Architecture Notes

- **Routing**: `/` → `<Desktop>` (macOS landing). Content routes (`/about`, `/projects`, etc.) wrap pages in `<DesktopLayout>` (Finder window). `/blog/:slug` and `/resume` use `<EditorLayout>` (text editor window).
- **Blog posts**: Metadata is manually declared in `src/lib/blog.ts`. MDX files live in `src/content/blog/<slug>.mdx` and are dynamically imported via `getPostContent(slug)`.
- **Mobile**: `useIsMobile` hook switches Desktop to an iOS-style app grid; DesktopLayout renders a simplified layout.
- **Theme**: Site is permanently dark-themed. CSS custom properties `--accent` (`#60a5fa`) and `--border` (`#2c2c2e`) are defined in `:root`. No `useTheme` hook exists — do not add light/dark toggling.
- **Animations**: Use `framer-motion` `motion.*` components with `initial/animate/transition` props.

## Code Style

### TypeScript
- Strict mode on: `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `noUncheckedSideEffectImports`, `erasableSyntaxOnly`
- Use `interface` for object shapes, `type` for unions/intersections/primitives
- Always include `.tsx` / `.ts` extensions in relative imports
- Use `import type` for type-only imports
- Prefix unused parameters with `_` if they cannot be removed

### Components
```tsx
// Named export, no React.FC, destructured props with types
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`rounded-xl border border-[#2c2c2e] bg-[#1c1c1e] ${className}`}
    >
      {children}
    </motion.div>
  )
}
```

### Import Order
```typescript
// 1. External packages
import { useState } from 'react'
import { motion } from 'framer-motion'
// 2. Internal components / modules
import { Button } from '../ui/Button.tsx'
import type { BlogPost } from '../../types/blog'
// 3. Styles (top-level files only)
import './index.css'
// 4. Assets
import logo from './assets/logo.svg'
```

### Naming
| Entity | Convention | Example |
|--------|-----------|---------|
| Components / Types | PascalCase | `DesktopIcon`, `BlogPost` |
| Files (components) | PascalCase | `DesktopIcon.tsx` |
| Files (utils/hooks) | camelCase | `useIsMobile.ts`, `blog.ts` |
| Hooks | `use` prefix | `useIsMobile` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Variables/functions | camelCase | `formatDate`, `isMobile` |

### Styling
- Tailwind utility classes are preferred over custom CSS
- Use `dark:` prefix sparingly — the site is always dark; use explicit color values or CSS custom props instead
- CSS custom properties: `var(--accent)` for blue accent (`#60a5fa`), `var(--border)` for borders (`#2c2c2e`)
- Custom CSS goes in `src/index.css`; scoped component styles are acceptable inline via `className`
- glassmorphism pattern: `bg-white/10 backdrop-blur-xl border border-white/12`

### Error Handling
```typescript
// Always type errors; use optional chaining and nullish coalescing
async function getPostContent(slug: string): Promise<React.ComponentType | null> {
  try {
    const mod = await import(`../content/blog/${slug}.mdx`)
    return mod.default
  } catch (error) {
    console.error(`Failed to load blog post: ${slug}`, error)
    return null
  }
}
```

## Adding Content

### New blog post
1. Create `src/content/blog/<slug>.mdx` with frontmatter (`title`, `description`, `date`, `tags`)
2. Add an entry to the `blogPosts` array in `src/lib/blog.ts`

### New page/route
1. Create `src/pages/MyPage.tsx` (default or named export)
2. Add a `<Route>` in `src/App.tsx`, wrapping with `<DesktopLayout>` or `<EditorLayout>` as appropriate

### New component
Place in the most specific subdirectory under `src/components/`. Follow the Card/Button pattern above.

## Key Dependencies & Versions

| Package | Version |
|---------|---------|
| react | 19.2.4 |
| vite | 8.0.0 |
| tailwindcss | 4.2.1 |
| react-router-dom | 7.13.1 |
| framer-motion | 12.36.0 |
| typescript | ~5.9.3 |
| @mdx-js/rollup | 3.1.1 |

---
**Last Updated**: 2026-04-12 | **For**: AI coding agents in this repository
