import { useNavigate } from 'react-router-dom'
import { useCallback } from 'react'

export interface NavOrigin {
  x: number
  y: number
}

export function useRippleNavigate() {
  const navigate = useNavigate()

  return useCallback((to: string, origin?: NavOrigin) => {
    const x = origin ? `${origin.x}px` : '50%'
    const y = origin ? `${origin.y}px` : '50%'
    document.documentElement.style.setProperty('--ripple-x', x)
    document.documentElement.style.setProperty('--ripple-y', y)

    if ('startViewTransition' in document) {
      document.startViewTransition(() => {
        navigate(to)
      })
    } else {
      navigate(to)
    }
  }, [navigate])
}
