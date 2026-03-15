import { motion } from 'framer-motion'
import { Linkedin, Mail, Github, QrCode } from 'lucide-react'
import { Button } from '../ui/Button'
import linkedinQR from '../../assets/yatheesh_linkedin.JPG'

export function Contact() {
  return (
    <section className="container mx-auto px-4 py-20" aria-labelledby="contact-heading">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <header className="text-center mb-12">
          <h2 id="contact-heading" className="text-4xl font-bold text-[var(--text-primary)] mb-4">
            Let's Connect
          </h2>
          <p className="text-[var(--text-secondary)] mb-8 text-lg leading-relaxed">
            Open to <span className="text-[var(--text-primary)] font-semibold">UI Architect / Principal Frontend Engineer</span> roles 
            where frontend architecture, scale, and system thinking are first-class concerns.
          </p>
          <p className="text-[var(--text-secondary)] mb-12 text-lg">
            Interested in collaborating on challenging frontend problems or discussing architecture? 
            Let's connect.
          </p>

          <nav className="flex flex-wrap justify-center gap-4 mb-12" aria-label="Contact links">
            <Button href="https://www.linkedin.com/in/yatheeshkonduru/" variant="primary">
              <Linkedin size={20} className="inline mr-2" aria-hidden="true" /> Connect on LinkedIn
            </Button>
            <Button href="mailto:yatheesh@example.com" variant="secondary">
              <Mail size={20} className="inline mr-2" aria-hidden="true" /> Send Email
            </Button>
            <Button href="https://github.com/yatheeshkonduru" variant="secondary">
              <Github size={20} className="inline mr-2" aria-hidden="true" /> GitHub
            </Button>
          </nav>
        </header>

        {/* LinkedIn QR Code - Modern Sleek Design */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
          aria-label="LinkedIn QR code for quick connection"
        >
          <figure className="relative group max-w-sm">
            {/* Animated gradient background */}
            <motion.div 
              className="absolute -inset-3 bg-gradient-to-r from-[var(--accent)] via-blue-500 to-[var(--secondary)] rounded-2xl opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700"
              animate={{ rotate: [0, 180, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              aria-hidden="true"
            />
            
            {/* Glassmorphism card */}
            <motion.div 
              className="relative bg-gradient-to-br from-white/95 to-white/90 dark:from-[var(--bg-secondary)]/95 dark:to-[var(--bg-secondary)]/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/20 dark:border-white/10"
              whileHover={{ scale: 1.02, y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Top decorative bar */}
              <div className="h-2 bg-gradient-to-r from-[var(--accent)] via-blue-500 to-[var(--secondary)]" aria-hidden="true" />
              
              {/* Card content */}
              <div className="p-8">
                {/* Card header */}
                <header className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="p-2 bg-blue-500/10 dark:bg-blue-500/20 rounded-lg"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      aria-hidden="true"
                    >
                      <Linkedin className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                    </motion.div>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)]">Quick Connect</h3>
                      <p className="text-xs text-[var(--text-secondary)]">LinkedIn Profile</p>
                    </div>
                  </div>
                  
                  {/* Scanning indicator */}
                  <motion.div
                    className="flex gap-1"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    aria-hidden="true"
                    role="presentation"
                  >
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                  </motion.div>
                </header>
                
                {/* QR Code */}
                <div className="relative mb-6 group/qr">
                  {/* Corner decorations */}
                  <div className="absolute -top-2 -left-2 w-6 h-6 border-t-3 border-l-3 border-[var(--accent)] rounded-tl-lg transition-all duration-300 group-hover/qr:border-blue-500" aria-hidden="true" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 border-t-3 border-r-3 border-[var(--accent)] rounded-tr-lg transition-all duration-300 group-hover/qr:border-blue-500" aria-hidden="true" />
                  <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-3 border-l-3 border-[var(--accent)] rounded-bl-lg transition-all duration-300 group-hover/qr:border-blue-500" aria-hidden="true" />
                  <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-3 border-r-3 border-[var(--accent)] rounded-br-lg transition-all duration-300 group-hover/qr:border-blue-500" aria-hidden="true" />
                  
                  {/* Scanning line animation */}
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover/qr:opacity-100 pointer-events-none"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    aria-hidden="true"
                  />
                  
                  <div className="bg-white p-4 rounded-xl shadow-inner">
                    <img
                      src={linkedinQR}
                      alt="LinkedIn QR Code — scan with your phone camera to connect with Yatheesh Konduru on LinkedIn"
                      className="w-64 h-64 object-contain mx-auto transition-transform duration-300 group-hover/qr:scale-105"
                    />
                  </div>
                </div>
                
                {/* Card footer */}
                <footer className="flex items-center justify-center gap-2 text-sm">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    aria-hidden="true"
                  >
                    <QrCode className="w-4 h-4 text-[var(--accent)]" />
                  </motion.div>
                  <strong className="font-semibold text-[var(--text-primary)]">
                    Scan with your camera
                  </strong>
                </footer>
                
                <p className="text-xs text-[var(--text-secondary)] text-center mt-2">
                  Point your phone camera at the QR code to connect instantly
                </p>
              </div>
              
              {/* Bottom shine effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" aria-hidden="true" />
            </motion.div>
          </figure>
        </motion.div>
      </motion.div>
    </section>
  )
}
