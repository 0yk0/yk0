import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { useEffect } from 'react'
import { PageLayout } from './components/layout/PageLayout.tsx'
import { AboutPage } from './pages/AboutPage.tsx'
import { ExpertisePage } from './pages/ExpertisePage.tsx'
import { ProjectsPage } from './pages/ProjectsPage.tsx'
import { ContactPage } from './pages/ContactPage.tsx'
import { BlogPage } from './pages/BlogPage.tsx'
import { BlogPostPage } from './pages/BlogPostPage.tsx'
import { ResumePage } from './pages/ResumePage.tsx'
import { TalksPage } from './pages/TalksPage.tsx'
import { TalkDetailPage } from './pages/TalkDetailPage.tsx'
import { NotFound } from './pages/NotFound.tsx'
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage.tsx'
import { useTheme } from './hooks/useTheme.ts'
import { useClickParticles } from './hooks/useClickParticles.ts'

function ScrollToTop() {
  const { pathname } = useLocation()

  // On every hard load / refresh — ripple reveal from center
  useEffect(() => {
    if (!('startViewTransition' in document)) return
    document.documentElement.style.setProperty('--ripple-x', '50%')
    document.documentElement.style.setProperty('--ripple-y', '50%')
    document.startViewTransition(() => {})
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // On client-side navigation — scroll to top
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  // Apply theme to <html> on load and whenever it changes
  useTheme()
  // Subtle click particle burst across the entire viewport
  useClickParticles()

  return (
    <HelmetProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          {/* Home = About */}
          <Route
            path="/"
            element={
              <PageLayout>
                <AboutPage />
              </PageLayout>
            }
          />
          {/* Keep /about working for any old links */}
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route
            path="/expertise"
            element={
              <PageLayout>
                <ExpertisePage />
              </PageLayout>
            }
          />
          <Route
            path="/projects"
            element={
              <PageLayout>
                <ProjectsPage />
              </PageLayout>
            }
          />
          <Route
            path="/contact"
            element={
              <PageLayout>
                <ContactPage />
              </PageLayout>
            }
          />
          <Route
            path="/blog"
            element={
              <PageLayout>
                <BlogPage />
              </PageLayout>
            }
          />
          <Route
            path="/blog/:slug"
            element={
              <PageLayout>
                <BlogPostPage />
              </PageLayout>
            }
          />
          <Route
            path="/resume"
            element={
              <PageLayout>
                <ResumePage />
              </PageLayout>
            }
          />
          <Route
            path="/talks"
            element={
              <PageLayout>
                <TalksPage />
              </PageLayout>
            }
          />
          <Route
            path="/talks/:slug"
            element={
              <PageLayout>
                <TalkDetailPage />
              </PageLayout>
            }
          />
          <Route path="*" element={<NotFound />} />
          <Route
            path="/privacy"
            element={
              <PageLayout>
                <PrivacyPolicyPage />
              </PageLayout>
            }
          />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
