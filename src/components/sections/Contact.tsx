import { motion } from 'framer-motion'
import { ContactForm } from '../ui/ContactForm.tsx'
import { PageBreadcrumb } from '../ui/PageBreadcrumb.tsx'

export function Contact() {
  return (
    <section aria-labelledby="contact-heading">
      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Contact' }]} />

      <div className="gr-container py-12 md:py-16" style={{ maxWidth: '720px' }}>
        <h1
          id="contact-heading"
          className="mb-2 text-3xl md:text-4xl font-bold"
          style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
        >
          Get in Touch
        </h1>
        <p className="mb-8 text-sm leading-relaxed" style={{ color: 'var(--gr-brown-mid)', maxWidth: '60ch' }}>
          Interested in a <strong style={{ color: 'var(--gr-brown)' }}>UI Architect / Principal Frontend Engineer</strong> conversation?
          Share the role, team, or product context and I will reply with the most relevant experience.
        </p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}
