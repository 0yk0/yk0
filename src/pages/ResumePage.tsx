import { SEO } from '../components/seo/SEO'
import { ResumePreview } from '../components/resume/ResumePreview'

export function ResumePage() {
  return (
    <>
      <SEO
        title="Resume - Yatheesh Konduru | UI Architect & Principal Frontend Engineer"
        description="Preview the resume of Yatheesh Konduru, UI Architect and Principal Frontend Engineer."
      />
      <ResumePreview />
    </>
  )
}
