# AGENTS.md - Developer Guide for AI Coding Agents

## Project Overview

This is a **portfolio website and blog** built with:
- **React 19.2.4** with TypeScript (functional components, no React.FC)
- **Vite 8.0.0** as build tool and dev server
- **Tailwind CSS 4.2.1** for styling (v4 syntax with `@import "tailwindcss"`)
- **React Router DOM 7.13.1** for routing
- **Framer Motion 12.36.0** for animations
- **MDX 3.1.1** for blog content (with rehype-prism-plus, remark-gfm)
- **ESLint** with TypeScript support (flat config format)
- **Target**: ES2023, modern browsers

## Build, Lint & Test Commands

### Development
```bash
npm run dev          # Start dev server (http://localhost:5173)
npm run preview      # Preview production build locally
```

### Build & Type Checking
```bash
npm run build        # Type check + production build (outputs to dist/)
tsc -b               # Type check only (no build)
tsc -b --force       # Force recompile all files
```

### Linting
```bash
npm run lint         # Lint all .ts and .tsx files
npm run lint -- --fix # Auto-fix linting issues
```

### Testing
```bash
# No test framework currently configured
# To add tests, consider: Vitest + React Testing Library, Playwright
```

## Project Structure

```
yk0/
├── src/
│   ├── main.tsx              # App entry point (React root with ThemeProvider)
│   ├── App.tsx               # Root component (Router + HelmetProvider)
│   ├── index.css             # Global styles (Tailwind v4 + custom CSS)
│   ├── components/           # Reusable components
│   │   ├── layout/           # Layout components (Header, Footer, Layout)
│   │   ├── sections/         # Page sections (Hero, Projects, etc.)
│   │   ├── blog/             # Blog-specific components (BlogCard, etc.)
│   │   ├── ui/               # UI primitives (Button, Card, ThemeToggle)
│   │   ├── seo/              # SEO components (SEO, metadata)
│   │   └── MDXComponents.tsx # Custom MDX component overrides
│   ├── pages/                # Page-level components (Home, BlogPage, etc.)
│   ├── hooks/                # Custom hooks (useTheme.tsx)
│   ├── lib/                  # Utility functions (blog.ts)
│   ├── types/                # TypeScript type definitions
│   ├── content/              # MDX blog posts and content
│   └── assets/               # Images, icons, static files
├── public/                   # Static assets (served as-is)
├── dist/                     # Production build output (gitignored)
├── vite.config.ts            # Vite + MDX + Tailwind config
├── eslint.config.js          # ESLint flat config
├── tsconfig.json             # Root TypeScript config (references)
├── tsconfig.app.json         # App-specific TS config (strict mode)
├── tsconfig.node.json        # Node/build scripts TS config
└── package.json              # Dependencies and scripts
```

## Code Style Guidelines

### Import Organization
Order imports in this sequence:
```typescript
// 1. External libraries (React, third-party)
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// 2. Internal modules/components
import App from './App.tsx'

// 3. Styles
import './index.css'

// 4. Assets
import logo from './assets/logo.svg'
```

### TypeScript Conventions
- **Strict mode enabled**: All strict TypeScript checks are on
- **No implicit any**: Always type your variables and function parameters
- **No unused locals/parameters**: Remove or prefix with underscore `_`
- **Explicit return types**: Preferred for exported functions
- **Use `interface` for objects**, `type` for unions/primitives
- **File extensions**: Always include `.tsx` or `.ts` in imports

```typescript
// Good
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

export function Button({ label, onClick, disabled = false }: ButtonProps): JSX.Element {
  return <button onClick={onClick} disabled={disabled}>{label}</button>
}

// Avoid
function Button(props) {  // Missing types
  return <button>{props.label}</button>
}
```

### React Patterns
- **Use functional components** with hooks (no class components)
- **Named exports preferred** for components (easier to refactor)
- **Default exports acceptable** for page-level components
- **Destructure props** in function parameters
- **Use React 19 features**: No need for `React.FC`, use plain functions
- **Hooks**: Follow Rules of Hooks (top level, not in conditions)

```typescript
// Good - React 19 style
import { useState } from 'react'

interface CounterProps {
  initialCount?: number
}

export function Counter({ initialCount = 0 }: CounterProps) {
  const [count, setCount] = useState(initialCount)
  
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  )
}
```

### Naming Conventions
- **Components**: PascalCase (`UserProfile`, `BlogPost`)
- **Files**: PascalCase for components (`Button.tsx`), camelCase for utils (`formatDate.ts`)
- **Hooks**: camelCase starting with `use` (`useAuth`, `useFetch`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`, `MAX_RETRIES`)
- **Variables/Functions**: camelCase (`userName`, `fetchData`)
- **Interfaces/Types**: PascalCase (`User`, `BlogPostData`)
- **CSS classes**: Use Tailwind utility classes

### Styling with Tailwind CSS v4
- **Import syntax**: Use `@import "tailwindcss"` in CSS (v4 syntax)
- **Utility-first approach**: Prefer utility classes over custom CSS
- **Responsive design**: Use responsive prefixes (`sm:`, `md:`, `lg:`)
- **Dark mode**: Use `dark:` prefix when implementing dark theme
- **Custom styles**: Place in CSS files when utilities aren't sufficient

```tsx
// Good
<div className="flex items-center justify-between p-4 bg-white dark:bg-gray-900">
  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
    Portfolio
  </h1>
</div>
```

### Error Handling
- **Use try-catch** for async operations
- **Display user-friendly error messages**
- **Log errors** to console in development
- **Handle null/undefined** with optional chaining and nullish coalescing

```typescript
// Good
async function fetchUserData(id: string): Promise<User | null> {
  try {
    const response = await fetch(`/api/users/${id}`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    return await response.json()
  } catch (error) {
    console.error('Failed to fetch user:', error)
    return null
  }
}
```

## Development Workflow

1. **Starting development**: Run `npm run dev`
2. **Making changes**: Hot Module Replacement (HMR) is enabled
3. **Type checking**: TypeScript errors appear in terminal and editor
4. **Linting**: Run `npm run lint` before committing
5. **Building**: Run `npm run build` to ensure production build works
6. **Preview build**: Run `npm run preview` to test production build locally

## Important Notes

- **Module System**: ESM only (`"type": "module"` in package.json)
- **JSX Transform**: Uses automatic JSX runtime (no need to import React in every file, but you can)
- **Vite Specifics**: 
  - Use `import.meta.env` for environment variables
  - Assets in `public/` served at root
  - Assets in `src/assets/` processed by Vite
- **React 19**: New features available (no `React.FC` needed, improved hooks)
- **Strict TypeScript**: `verbatimModuleSyntax`, `noUncheckedSideEffectImports` enabled
- **ESLint Flat Config**: Uses new flat config format (eslint.config.js)

## Adding New Features

When adding new functionality:
1. Create component files in `src/` or appropriate subdirectory
2. Follow the naming and structure conventions above
3. Add TypeScript types for all props and data structures
4. Use Tailwind CSS for styling
5. Test in dev mode with HMR
6. Run linter before committing
7. Ensure production build succeeds

## Common Tasks

### Adding a new component
```typescript
// src/components/BlogCard.tsx
interface BlogCardProps {
  title: string
  excerpt: string
  date: string
  slug: string
}

export function BlogCard({ title, excerpt, date, slug }: BlogCardProps) {
  return (
    <article className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold">{title}</h2>
      <p className="text-gray-600 mt-2">{excerpt}</p>
      <time className="text-sm text-gray-400">{date}</time>
    </article>
  )
}
```

### Adding environment variables
Create `.env.local` file (gitignored by default with `*.local` pattern):
```
VITE_API_URL=https://api.example.com
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

### Adding blog posts
1. Create MDX file in `src/content/blog/` with slug as filename (e.g., `my-post.mdx`)
2. Add metadata to `src/lib/blog.ts` in the `blogPosts` array
3. Use custom MDX components from `src/components/MDXComponents.tsx`
4. Syntax highlighting automatically applied via rehype-prism-plus

### Working with themes
- Dark/light theme managed by `useTheme` hook from `src/hooks/useTheme.tsx`
- Theme stored in localStorage and applied via CSS classes
- Use CSS custom properties: `var(--bg-primary)`, `var(--text-primary)`, etc.
- Tailwind `dark:` prefix works, but prefer CSS custom properties for consistency

---

**Last Updated**: 2026-04-02  
**For**: AI coding agents working in this repository
