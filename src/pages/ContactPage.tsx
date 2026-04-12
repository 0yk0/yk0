import { Contact } from '../components/sections/Contact'
import { SEO } from '../components/seo/SEO'

export function ContactPage() {
  return (
    <>
      <SEO 
        title="Contact - Yatheesh Konduru | Let's Connect"
        description="Get in touch for UI Architect / Principal Frontend Engineer roles. Available for hybrid work with immediate start."
      />
      <Contact />
    </>
  )
}
