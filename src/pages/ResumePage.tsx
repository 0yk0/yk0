import { SEO } from '../components/seo/SEO'
import { ResumePreview } from '../components/resume/ResumePreview'

export function ResumePage() {
  return (
    <>
      <SEO
        title="Resume - Yatheesh Konduru | Software Architect & Principal Engineer"
        description="Preview the resume of Yatheesh Konduru, Software Architect and Principal Engineer with 15 years building enterprise systems."
      />
      <ResumePreview />
    </>
  )
}
