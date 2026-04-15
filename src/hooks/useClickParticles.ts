import { useEffect } from 'react'

const PARTICLE_COUNT = 8
const COLORS: Record<string, string> = {
  goodreads: '#408558',
  kindle:    '#3a3a3a',
}

function getAccentColor(): string {
  const theme = document.documentElement.getAttribute('data-theme') ?? 'goodreads'
  return COLORS[theme] ?? COLORS.goodreads
}

function spawnParticles(x: number, y: number) {
  const color = getAccentColor()

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = (360 / PARTICLE_COUNT) * i + Math.random() * 20 - 10
    const distance = 28 + Math.random() * 24        // 28–52px
    const size = 3 + Math.random() * 4              // 3–7px
    const duration = 480 + Math.random() * 160      // 480–640ms
    const rad = (angle * Math.PI) / 180
    const dx = Math.cos(rad) * distance
    const dy = Math.sin(rad) * distance

    const el = document.createElement('span')

    el.style.cssText = [
      'position:fixed',
      `left:${x}px`,
      `top:${y}px`,
      `width:${size}px`,
      `height:${size}px`,
      `margin-left:${-size / 2}px`,
      `margin-top:${-size / 2}px`,
      'border-radius:50%',
      `background:${color}`,
      'opacity:0.75',
      'pointer-events:none',
      `z-index:99999`,
      `--dx:${dx}px`,
      `--dy:${dy}px`,
      `animation:click-particle ${duration}ms ease-out forwards`,
    ].join(';')

    document.body.appendChild(el)

    el.addEventListener('animationend', () => el.remove(), { once: true })
  }
}

export function useClickParticles() {
  useEffect(() => {
    function onMouseDown(e: MouseEvent) {
      // Skip if user prefers reduced motion
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      spawnParticles(e.clientX, e.clientY)
    }

    window.addEventListener('mousedown', onMouseDown)
    return () => window.removeEventListener('mousedown', onMouseDown)
  }, [])
}
