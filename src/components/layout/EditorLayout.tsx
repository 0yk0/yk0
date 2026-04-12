import { MenuBar } from '../desktop/MenuBar'
import { Dock } from '../desktop/Dock'
import { DesktopBackground } from '../desktop/DesktopBackground'
import type { ReactNode } from 'react'
import { useIsMobile } from '../../hooks/useIsMobile'

interface EditorLayoutProps {
  children: ReactNode
}

export function EditorLayout({ children }: EditorLayoutProps) {
  const isMobile = useIsMobile()

  return (
    <div className="relative h-[100dvh] w-screen overflow-hidden">
      <DesktopBackground />

      {/* MenuBar */}
      <MenuBar />

      {!isMobile && <Dock />}

      {/* Text Editor Window - Already draggable */}
      <div className="absolute inset-0 z-30 flex min-h-0 items-center justify-center p-0 sm:p-4">
        {children}
      </div>
    </div>
  )
}
