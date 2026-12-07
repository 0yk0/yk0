import { Contact } from '../components/sections/Contact'
import { SEO } from '../components/seo/SEO'

export function ContactPage() {
  return (
    <>
      <SEO
        title="Contact - Yatheesh Konduru | Architect & Principal Roles"
        description="Get in touch about Software Architect, Principal Engineer, or Staff Engineer roles."
      />
      <Contact />
    </>
  )
}
