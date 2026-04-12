import { motion } from 'framer-motion'
import { ContactForm } from '../ui/ContactForm'

export function Contact() {
  return (
    <section className="px-5 py-8 md:px-10 md:py-12" aria-labelledby="contact-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl"
      >
        <header className="mb-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6 text-left md:mb-10 md:p-8">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-300/80">
            Contact
          </p>
          <h2 id="contact-heading" className="mb-3 text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Get in Touch
          </h2>
          <p className="max-w-2xl text-sm leading-7 text-gray-300 md:text-base">
            Interested in a <span className="font-semibold text-white">UI Architect / Principal Frontend Engineer</span>
            {' '}conversation? Share the role, team, or product context and I will reply with the most relevant experience.
          </p>
        </header>

        <ContactForm />
      </motion.div>
    </section>
  )
}
