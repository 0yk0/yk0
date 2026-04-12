import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'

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
      // FormSpree endpoint - Replace with your actual FormSpree form ID
      // Get free form at: https://formspree.io/
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setFormState('success')
        setFormData({ name: '', email: '', company: '', message: '' })
        // Reset success state after 5 seconds
        setTimeout(() => setFormState('idle'), 5000)
      } else {
        setFormState('error')
        setTimeout(() => setFormState('idle'), 5000)
      }
    } catch (error) {
      console.error('Form submission error:', error)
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mx-auto max-w-4xl rounded-2xl border border-white/10 bg-white/[0.04] p-5 md:p-8"
    >
      <div className="mb-6 flex flex-col gap-3 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">Open a conversation</h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
            Best for roles, architecture discussions, leadership opportunities, or complex frontend engagements.
          </p>
        </div>
        <div className="rounded-2xl border border-sky-400/20 bg-sky-400/10 px-4 py-3 text-sm text-sky-100 md:max-w-[15rem]">
          <p className="font-medium">Direct email</p>
          <a href="mailto:yatheesh.konduru@outlook.com" className="mt-1 block text-sky-200 hover:text-white">
            yatheesh.konduru@outlook.com
          </a>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div className="grid gap-5 md:grid-cols-2">
          <label htmlFor="name" className="mb-2 block text-sm font-medium text-white">
            Name *
            <input
              type="text"
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#2c2c2e] bg-[#12151d] px-4 py-3 text-white placeholder-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Your full name"
              disabled={formState === 'submitting'}
            />
          </label>
          <label htmlFor="email" className="mb-2 block text-sm font-medium text-white">
            Email *
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#2c2c2e] bg-[#12151d] px-4 py-3 text-white placeholder-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="your.email@company.com"
              disabled={formState === 'submitting'}
            />
          </label>
        </div>

        {/* Company Field */}
        <div>
          <label htmlFor="company" className="mb-2 block text-sm font-medium text-white">
            Company
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-[#2c2c2e] bg-[#12151d] px-4 py-3 text-white placeholder-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Your company name (optional)"
              disabled={formState === 'submitting'}
            />
          </label>
        </div>

        {/* Message Field */}
        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium text-white">
            Message *
            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange}
              rows={6}
              className="mt-2 w-full resize-vertical rounded-xl border border-[#2c2c2e] bg-[#12151d] px-4 py-3 text-white placeholder-gray-500 transition-all focus:outline-none focus:ring-2 focus:ring-sky-500"
              placeholder="Tell me about the role, architecture challenge, or opportunity you'd like to discuss..."
              disabled={formState === 'submitting'}
            />
          </label>
        </div>

        {/* Submit Button */}
        <div>
          <motion.button
            type="submit"
            disabled={formState === 'submitting' || formState === 'success'}
            className={`w-full px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
              formState === 'success'
                ? 'bg-green-500 text-white cursor-not-allowed'
                : formState === 'error'
                ? 'bg-red-500 text-white'
                : 'bg-sky-500 text-white hover:bg-sky-400'
             }`}
            whileHover={formState === 'idle' ? { scale: 1.02 } : {}}
            whileTap={formState === 'idle' ? { scale: 0.98 } : {}}
          >
            {formState === 'submitting' && (
              <>
                <motion.div
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Sending...
              </>
            )}
            {formState === 'success' && (
              <>
                <CheckCircle size={20} />
                Message Sent!
              </>
            )}
            {formState === 'error' && (
              <>
                <AlertCircle size={20} />
                Error - Please try again
              </>
            )}
            {formState === 'idle' && (
              <>
                <Send size={20} />
                Send Message
              </>
            )}
          </motion.button>
        </div>

        {/* Success/Error Messages */}
        {formState === 'success' && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-green-400 text-center"
          >
            Thanks for reaching out! I'll get back to you soon.
          </motion.p>
        )}
        {formState === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-red-400 text-center"
          >
            Something went wrong. Please try emailing me directly or use LinkedIn.
          </motion.p>
        )}
      </form>

      {/* Privacy Note */}
      <p className="mt-6 text-xs text-center text-gray-400">
        Your information will only be used to respond to your inquiry. No spam, ever.
      </p>
    </motion.div>
  )
}
