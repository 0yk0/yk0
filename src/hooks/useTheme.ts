import { useState, useEffect, useCallback } from 'react'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'yk0-theme'

const FAVICON_COLOR: Record<Theme, string> = {
  light: '#F5C542',
  dark: '#0f172a',
}

function buildFaviconHref(theme: Theme): string {
  const fill = FAVICON_COLOR[theme]
  const textColor = theme === 'dark' ? '#F5C542' : '#111827'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="10" fill="${fill}"/><text x="16" y="22" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="${textColor}" letter-spacing="-0.5">YK</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

function applyFavicon(theme: Theme) {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (link) {
    link.href = buildFaviconHref(theme)
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute('data-theme', theme)
  applyFavicon(theme)
}

function getSystemTheme(): Theme {
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark'
  }
  return 'light'
}

export interface RippleOrigin {
  x: number
  y: number
}

export function useTheme(): [Theme, (origin?: RippleOrigin) => void] {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
      return stored === 'light' || stored === 'dark' ? stored : getSystemTheme()
    } catch {
      return getSystemTheme()
    }
  })

  useEffect(() => {
    applyTheme(theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // ignore
    }
  }, [theme])

  const toggle = useCallback((origin?: RippleOrigin) => {
    const next: Theme = theme === 'light' ? 'dark' : 'light'

    // Set CSS custom properties for the ripple origin
    const x = origin ? `${origin.x}px` : '50%'
    const y = origin ? `${origin.y}px` : '50%'
    document.documentElement.style.setProperty('--ripple-x', x)
    document.documentElement.style.setProperty('--ripple-y', y)

    // Use View Transitions API if available, otherwise apply directly
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      document.startViewTransition(() => {
        applyTheme(next)
        setTheme(next)
        try { localStorage.setItem(STORAGE_KEY, next) } catch { /* ignore */ }
      })
    } else {
      applyTheme(next)
      setTheme(next)
      try { localStorage.setItem(STORAGE_KEY, next) } catch { /* ignore */ }
    }
  }, [theme])

  return [theme, toggle]
}
