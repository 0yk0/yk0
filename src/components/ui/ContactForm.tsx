import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import { track } from '../../lib/analytics.ts'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function isValidEmail(value: string) {
  return EMAIL_PATTERN.test(value.trim())
}

export function ContactForm() {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [emailError, setEmailError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim(),
      message: formData.message.trim(),
    }

    if (!isValidEmail(payload.email)) {
      setEmailError('Enter a valid email address, e.g. you@company.com.')
      document.getElementById('email')?.focus()
      return
    }

    setEmailError('')
    setFormData(payload)
    setFormState('submitting')

    try {
      const response = await fetch('https://formspree.io/f/mjgjbbjv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (response.ok) {
        track('contact_form_submit_success', { has_company: payload.company ? 'true' : 'false' })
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
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))

    // Clear the email error as soon as the value becomes valid.
    if (name === 'email' && emailError && isValidEmail(value)) {
      setEmailError('')
    }
  }

  const handleEmailBlur = () => {
    const email = formData.email.trim()
    if (email !== formData.email) {
      setFormData(prev => ({ ...prev, email }))
    }
    if (email && !isValidEmail(email)) {
      setEmailError('Enter a valid email address, e.g. you@company.com.')
    } else {
      setEmailError('')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="gr-card p-6 md:p-8"
    >
      <h3 className="text-xl mb-5">
        Send a Message
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name + Email row */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm" style={{ color: 'var(--ink)' }}>
              Name <span style={{ color: 'var(--pencil-red)' }}>*</span>
            </label>
            <span className="sketch-field">
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="sketch-input"
                placeholder="Your full name"
                disabled={formState === 'submitting'}
              />
            </span>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm" style={{ color: 'var(--ink)' }}>
              Email <span style={{ color: 'var(--pencil-red)' }}>*</span>
            </label>
            <span className="sketch-field">
              <input
                type="email"
                id="email"
                name="email"
                required
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleEmailBlur}
                className="sketch-input"
                placeholder="your.email@company.com"
                disabled={formState === 'submitting'}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? 'email-error' : undefined}
              />
            </span>
            {emailError && (
              <p
                id="email-error"
                role="alert"
                className="mt-1.5 text-xs"
                style={{ color: 'var(--pencil-red)' }}
              >
                {emailError}
              </p>
            )}
          </div>
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm" style={{ color: 'var(--ink)' }}>
            Company
          </label>
          <span className="sketch-field">
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="sketch-input"
              placeholder="Your company name (optional)"
              disabled={formState === 'submitting'}
            />
          </span>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm" style={{ color: 'var(--ink)' }}>
            Message <span style={{ color: 'var(--pencil-red)' }}>*</span>
          </label>
          <span className="sketch-field">
            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="sketch-input resize-vertical"
              placeholder="Tell me about the role, architecture challenge, or opportunity you'd like to discuss..."
              disabled={formState === 'submitting'}
            />
          </span>
        </div>

        {/* Submit */}
        <div>
          <motion.button
            type="submit"
            disabled={formState === 'submitting' || formState === 'success'}
            className="gr-btn gr-btn-primary w-full"
            data-state={formState}
            style={formState === 'submitting' ? { opacity: 0.7 } : undefined}
            whileTap={formState === 'idle' ? { scale: 0.99 } : {}}
          >
            {formState === 'submitting' && (
              <>
                <motion.span
                  aria-hidden="true"
                  style={{
                    display: 'inline-block',
                    width: 16,
                    height: 16,
                    border: '2px solid var(--paper)',
                    borderTopColor: 'transparent',
                    borderRadius: '50%',
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Sending...
              </>
            )}
            {formState === 'success' && (
              <>
                <CheckCircle size={18} aria-hidden="true" />
                Message Sent!
              </>
            )}
            {formState === 'error' && (
              <>
                <AlertCircle size={18} aria-hidden="true" />
                Error — Please try again
              </>
            )}
            {formState === 'idle' && (
              <>
                <Send size={18} aria-hidden="true" />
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
            className="text-sm text-center"
            style={{ color: 'var(--pencil-green)' }}
          >
            Thanks for reaching out! I'll get back to you soon.
          </motion.p>
        )}
        {formState === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-center"
            style={{ color: 'var(--pencil-red)' }}
          >
            Something went wrong. Please try emailing me directly or use LinkedIn.
          </motion.p>
        )}
      </form>

      <p className="mt-6 text-xs text-center" style={{ color: 'var(--ink-subtle)' }}>
        Your information will only be used to respond to your inquiry. No spam, ever.
      </p>
    </motion.div>
  )
}
