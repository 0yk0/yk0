import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { DesktopLayout } from './components/layout/DesktopLayout'
import { EditorLayout } from './components/layout/EditorLayout'
import { Desktop } from './components/desktop/Desktop'
import { AboutPage } from './pages/AboutPage'
import { ExpertisePage } from './pages/ExpertisePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ContactPage } from './pages/ContactPage'
import { BlogPage } from './pages/BlogPage'
import { BlogPostPage } from './pages/BlogPostPage'
import { ResumePage } from './pages/ResumePage'
import { NotFound } from './pages/NotFound'

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          {/* Desktop landing page */}
          <Route path="/" element={<Desktop />} />
          
          {/* Content routes with desktop background + Finder window */}
          <Route path="/about" element={<DesktopLayout><AboutPage /></DesktopLayout>} />
          <Route path="/expertise" element={<DesktopLayout><ExpertisePage /></DesktopLayout>} />
          <Route path="/projects" element={<DesktopLayout><ProjectsPage /></DesktopLayout>} />
          <Route path="/contact" element={<DesktopLayout><ContactPage /></DesktopLayout>} />
          <Route path="/blog" element={<DesktopLayout><BlogPage /></DesktopLayout>} />
          
          {/* Blog post opens as text editor on desktop */}
          <Route path="/blog/:slug" element={<EditorLayout><BlogPostPage /></EditorLayout>} />
          <Route path="/resume" element={<EditorLayout><ResumePage /></EditorLayout>} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
    </HelmetProvider>
  )
}

export default App
