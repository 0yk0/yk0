import { useEffect, useState } from 'react'

const MOBILE_BREAKPOINT = 768

export function useIsMobile(): boolean {
  const getMatches = () => typeof window !== 'undefined' && window.innerWidth < MOBILE_BREAKPOINT

  const [isMobile, setIsMobile] = useState(getMatches)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(getMatches())
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return isMobile
}
