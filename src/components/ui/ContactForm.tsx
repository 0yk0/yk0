import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { track } from '../../lib/analytics.ts'

export function ContactForm() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormState('submitting')

    try {
      const response = await fetch('https://formspree.io/f/mjgjbbjv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        track('contact_form_submit_success', { has_company: formData.company ? 'true' : 'false' })
        setFormState('success')
        setFormData({ name: '', email: '', company: '', message: '' })
        setTimeout(() => setFormState('idle'), 5000)
      } else {
        track('contact_form_submit_error', { reason: 'server_error' })
        setFormState('error')
        setTimeout(() => setFormState('idle'), 5000)
      }
    } catch (error) {
      console.error('Form submission error:', error)
      track('contact_form_submit_error', { reason: 'network_error' })
      setFormState('error')
      setTimeout(() => setFormState('idle'), 5000)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const inputClass = [
    'mt-2 w-full rounded border border-[var(--gr-tan)] bg-[var(--gr-cream-dark)]',
    'px-4 py-2.5 text-[var(--gr-brown-mid)] text-sm',
    'placeholder-[var(--gr-mocha)]',
    'focus:outline-none focus:ring-2 focus:ring-[var(--gr-green)] focus:border-[var(--gr-green)]',
    'transition-all disabled:opacity-60',
  ].join(' ')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="gr-card p-6 md:p-8"
    >
      {/* Header row */}
      <div className="mb-6 flex flex-col gap-4 border-b border-[var(--gr-tan)] pb-6 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-[var(--gr-brown)]">Open a conversation</h3>
          <p className="mt-1 text-sm leading-relaxed text-[var(--gr-brown-light)] max-w-md">
            Best for roles, architecture discussions, leadership opportunities, or complex frontend engagements.
          </p>
        </div>
        <div className="rounded border border-[var(--gr-tan)] bg-[var(--gr-cream-dark)] px-4 py-3 text-sm md:max-w-[15rem] shrink-0">
          <p className="font-semibold text-[var(--gr-brown)] mb-1">Direct email</p>
          <a
            href="mailto:yatheesh.konduru@outlook.com"
            className="text-[var(--gr-link)] hover:text-[var(--gr-link-hover)] text-xs break-all"
          >
            yatheesh.konduru@outlook.com
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name + Email row */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--gr-brown)]">
              Name <span className="text-[var(--gr-red)]">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              placeholder="Your full name"
              disabled={formState === 'submitting'}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--gr-brown)]">
              Email <span className="text-[var(--gr-red)]">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="your.email@company.com"
              disabled={formState === 'submitting'}
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-[var(--gr-brown)]">
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={inputClass}
            placeholder="Your company name (optional)"
            disabled={formState === 'submitting'}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-[var(--gr-brown)]">
            Message <span className="text-[var(--gr-red)]">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className={`${inputClass} resize-vertical`}
            placeholder="Tell me about the role, architecture challenge, or opportunity you'd like to discuss..."
            disabled={formState === 'submitting'}
          />
        </div>

        {/* Submit */}
        <div>
          <motion.button
            type="submit"
            disabled={formState === 'submitting' || formState === 'success'}
            className={[
              'w-full px-6 py-3 rounded font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2',
              formState === 'success'
                ? 'bg-[var(--gr-green)] text-[var(--gr-cream)] cursor-not-allowed'
                : formState === 'error'
                ? 'bg-[var(--gr-red)] text-white'
                : 'bg-[var(--gr-green)] text-[var(--gr-cream)] hover:bg-[var(--gr-green-dark)]',
            ].join(' ')}
            whileHover={formState === 'idle' ? { scale: 1.01 } : {}}
            whileTap={formState === 'idle' ? { scale: 0.99 } : {}}
          >
            {formState === 'submitting' && (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-[var(--gr-cream)] border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Sending...
              </>
            )}
            {formState === 'success' && (
              <>
                <CheckCircle size={18} />
                Message Sent!
              </>
            )}
            {formState === 'error' && (
              <>
                <AlertCircle size={18} />
                Error — Please try again
              </>
            )}
            {formState === 'idle' && (
              <>
                <Send size={18} />
                Send Message
              </>
            )}
          </motion.button>
        </div>

        {/* Feedback messages */}
        {formState === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-[var(--gr-green)] text-center"
          >
            Thanks for reaching out! I'll get back to you soon.
          </motion.p>
        )}
        {formState === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-[var(--gr-red)] text-center"
          >
            Something went wrong. Please try emailing me directly or use LinkedIn.
          </motion.p>
        )}
      </form>

      <p className="mt-6 text-xs text-center text-[var(--gr-mocha)]">
        Your information will only be used to respond to your inquiry. No spam, ever.
      </p>
    </motion.div>
  )
}
