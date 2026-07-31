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
    'mt-2 w-full rounded-xl border-2',
    'px-4 py-3 text-sm',
    'placeholder-[var(--text-subtle)]',
    'focus:outline-none focus:ring-2 focus:ring-[#F5C542] focus:border-[#F5C542]',
    'transition-all disabled:opacity-60',
  ].join(' ')

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="gr-card p-6 md:p-8"
    >
      <h3 className="text-xl font-bold mb-5" style={{ color: 'var(--text)' }}>
        Send a Message
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name + Email row */}
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold" style={{ color: 'var(--text)' }}>
              Name <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className={inputClass}
              style={{
                backgroundColor: 'var(--surface-inset)',
                color: 'var(--text)',
                borderColor: 'var(--border)',
              }}
              placeholder="Your full name"
              disabled={formState === 'submitting'}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold" style={{ color: 'var(--text)' }}>
              Email <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              style={{
                backgroundColor: 'var(--surface-inset)',
                color: 'var(--text)',
                borderColor: 'var(--border)',
              }}
              placeholder="your.email@company.com"
              disabled={formState === 'submitting'}
            />
          </div>
        </div>

        {/* Company */}
        <div>
          <label htmlFor="company" className="block text-sm font-semibold" style={{ color: 'var(--text)' }}>
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className={inputClass}
            style={{
              backgroundColor: 'var(--surface-inset)',
              color: 'var(--text)',
              borderColor: 'var(--border)',
            }}
            placeholder="Your company name (optional)"
            disabled={formState === 'submitting'}
          />
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold" style={{ color: 'var(--text)' }}>
            Message <span style={{ color: '#EF4444' }}>*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className={`${inputClass} resize-vertical`}
            style={{
              backgroundColor: 'var(--surface-inset)',
              color: 'var(--text)',
              borderColor: 'var(--border)',
            }}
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
              'w-full px-6 py-3.5 rounded-full font-bold text-sm transition-all duration-200 flex items-center justify-center gap-2',
              formState === 'success'
                ? 'bg-[#10B981] text-white cursor-not-allowed'
                : formState === 'error'
                ? 'bg-[#EF4444] text-white'
                : '',
            ].join(' ')}
            style={
              formState === 'idle'
                ? {
                    backgroundColor: '#F5C542',
                    color: '#111827',
                    boxShadow: '0 4px 12px rgba(245, 197, 66, 0.4)',
                  }
                : formState === 'submitting'
                ? {
                    backgroundColor: '#F5C542',
                    color: '#111827',
                    opacity: 0.7,
                  }
                : {}
            }
            whileHover={formState === 'idle' ? { scale: 1.02 } : {}}
            whileTap={formState === 'idle' ? { scale: 0.98 } : {}}
          >
            {formState === 'submitting' && (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-[#111827] border-t-transparent rounded-full"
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
            className="text-sm text-center font-medium"
            style={{ color: '#10B981' }}
          >
            Thanks for reaching out! I'll get back to you soon.
          </motion.p>
        )}
        {formState === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-center font-medium"
            style={{ color: '#EF4444' }}
          >
            Something went wrong. Please try emailing me directly or use LinkedIn.
          </motion.p>
        )}
      </form>

      <p className="mt-6 text-xs text-center" style={{ color: 'var(--text-subtle)' }}>
        Your information will only be used to respond to your inquiry. No spam, ever.
      </p>
    </motion.div>
  )
}
