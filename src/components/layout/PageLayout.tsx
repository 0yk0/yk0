import type { ReactNode } from 'react'
import { Navbar } from './Navbar.tsx'
import { Footer } from './Footer.tsx'

interface PageLayoutProps {
  children: ReactNode
}

export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="gr-page flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
