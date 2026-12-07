# AGENTS.md

Personal portfolio and blog for Yatheesh Konduru (yk0.in). React 19 + TypeScript + Vite 8 SPA, Tailwind CSS 4, Framer Motion, MDX blog. No backend: the contact form posts to Formspree and analytics go to Microsoft Clarity.

## Commands

```bash
npm run dev      # Vite dev server at http://localhost:5173
npm run build    # tsc -b && vite build -> dist/  (the only typecheck)
npm run lint     # eslint .  (ESLint 9 flat config, ignores dist/)
npm run preview  # serve the production build
```

- There is no test framework, test script, or CI. Don't invent a test command.
- `npm run build` is the required final verification.
- The build warns about >500 kB chunks and a ~1 MB `pdf.worker` asset. That's expected, not a regression.
- Deploys to Vercel; `vercel.json` rewrites every path to `index.html` so client-side routes work.

## Stale docs: trust the code

`README.md`, `SETUP_INSTRUCTIONS.md`, and `OS_THEME_GUIDE.md` are outdated. They describe removed macOS/Windows "OS" themes and layouts, an old file tree, and a placeholder Formspree ID. Verify claims against `src/`, `package.json`, and config files instead.

## Entrypoints and routing

- `src/main.tsx` mounts `App` and calls `Clarity.init('wafg8gqpb9')` at import time.
- `src/App.tsx` defines every route. All pages render inside `PageLayout` (Navbar + Footer); `/` is the About/Hero page and `/about` redirects to `/`.
- Existing pages: about, expertise, projects, talks, blog, contact, resume, privacy, 404. The old Finder/editor/desktop layouts no longer exist.
- Internal navigation intentionally uses plain `<a href>` + `preventDefault()` + `useRippleNavigate()` (View Transitions API), e.g. in Navbar, Hero, and BlogPostPage. Keep the real `href` for accessibility/SEO and follow this pattern instead of routing clicks through React Router `<Link>`.
- New routes need a `<Route>` in `src/App.tsx`, a link in `Navbar`'s `navLinks` array, and an entry in `public/sitemap.xml` (the sitemap is static, not generated).

## Where content lives

- **Blog metadata:** hand-maintained in `src/lib/blog.ts` (`blogPosts`). MDX files live at `src/content/blog/<slug>.mdx` and are loaded by `getPostContent(slug)`.
  - Add a post in both places; the `slug` must match the MDX filename.
  - MDX frontmatter is **not** used for display — `BlogPostPage` reads `blog.ts`. Editing only frontmatter does nothing. MDX files use a legacy `excerpt` key; `blog.ts` uses `description`.
  - MDX renders through `MDXProvider` with `useMDXComponents()` from `src/components/MDXComponents.tsx`; add/adjust markdown element styling there.
- **Talks:** registry in `src/lib/talksData.ts`; photos and slide PDFs under `public/talks/<id>/`. Slides are rendered with react-pdf; the `pdfjs` worker setup must stay in the same module as `<Document>`/`<Page>` (`SlidesViewer.tsx`). A talk may instead (or also) ship a standalone HTML deck at `public/talks/<id>/index.html` and point `presentUrl` at it — it opens in a new tab, supports `?print` (Save as PDF) and `?notes` (speaker notes). `status: 'upcoming'` covers announced talks with no photos or PDF yet. Unconfirmed decks live under `public/talks/upcoming/`, which is gitignored: point `presentUrl` at that path only behind `import.meta.env.DEV`, so production never links to an asset that was never deployed.
- **Projects / Expertise / Hero:** inline arrays inside their section components under `src/components/sections/`.
- **Resume:** an HTML document at `/resume`. Content lives in `src/lib/resume.ts`, rendered by `ResumeSheet.tsx` inside `ResumePreview.tsx`. The Download button calls `window.print()`; the `@media print` rules in `src/index.css` turn the sheet into a clean A4 page for "Save as PDF". There is no static PDF (react-pdf is only for talk slides).

## Theme and styling

- Light theme by default; dark theme via `data-theme="dark"` on `<html>`. `src/hooks/useTheme.ts` owns the `yk0-theme` localStorage key, swaps the favicon, and animates toggles with the View Transitions API. The inline script in `index.html` applies the saved theme before React mounts to avoid a flash.
- `useTheme` is **not** a context. `App`, `Navbar`, and `Footer` each create their own instance and stay in sync only through the DOM attribute and localStorage. Don't assume toggling in one place re-renders another consumer.
- Design tokens (`--bg`, `--surface`, `--border`, `--text*`, `--accent` = `#F5C542`, `--blue`, semantic colors, code-block colors) live in `src/index.css` under `:root` and `[data-theme="dark"]`. Prefer `var(--token)`; many components use inline `style` for this.
- Reusable styling is the `gr-*` CSS layer: `gr-page`, `gr-container(-wide)`, `gr-card`, `gr-btn-primary|secondary|blue|ghost`, `gr-tag-*`, `gr-prose`. Prefer these plus Tailwind utilities.
- Tailwind 4 is wired through `@tailwindcss/vite`; there is no `tailwind.config` file. Don't introduce `dark:` variants — the site uses its own `data-theme` tokens.

## Code conventions

- Named exports only for components/pages (`App` is the sole default export). No `React.FC`; declare a local `interface` for props and destructure them.
- TS is strict with `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noUncheckedSideEffectImports`.
  - Use `import type` for type-only imports; prefix intentionally unused params with `_`.
  - `erasableSyntaxOnly` forbids enums, namespaces, and constructor parameter properties. Use unions/`const` objects instead.
- No path aliases; use relative imports. Both `../foo.tsx` and `../foo` resolve (`allowImportingTsExtensions` + bundler resolution) — match the surrounding file.
- Analytics: import `track` from `src/lib/analytics.ts`; it wraps Clarity and must never throw. Event names are snake_case (`blog_post_view`, `talk_slides_view`, `resume_download`, ...).
- SEO: each page calls `<SEO ... />` from `src/components/seo/SEO.tsx` (Helmet + JSON-LD, canonical hardcoded to `https://yk0.in`). Add it to any new page.

## Gotchas

- React `StrictMode` is on, so effects double-invoke in dev; that can duplicate analytics events locally.
- The Formspree endpoint is hardcoded in `ContactForm.tsx` (`formspree.io/f/mjgjbbjv`); the setup doc's placeholder instructions are stale.
- `SEO.tsx` and `index.html` reference `/og-image.png`, which is not in `public/`.
- `useClickParticles.ts` exists but is currently unused.
- `npm run lint` is currently green. Keep it that way: `react-hooks/set-state-in-effect` is enabled, so don't call `setState` synchronously inside an effect — derive loading state from a keyed `loaded` value instead.
