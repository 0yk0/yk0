import { motion } from 'framer-motion'
import { Download, FileText, Mail } from 'lucide-react'
import { resume } from '../../lib/resume.ts'
import { track } from '../../lib/analytics.ts'
import { ResumeSheet } from './ResumeSheet.tsx'

export function ResumePreview() {
  function handleDownload() {
    track('resume_download', { format: 'print' })
    window.print()
  }

  return (
    <section aria-label="Resume" className="resume-page">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="sketch-badge sketch-badge--pink mb-4">
            <FileText size={13} aria-hidden="true" />
            Resume
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <h1 className="text-3xl md:text-4xl lg:text-5xl">
              Resume
            </h1>

            <div className="resume-toolbar flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="gr-btn gr-btn-primary"
                aria-describedby="resume-print-hint"
              >
                <Download size={15} aria-hidden="true" />
                Download PDF
              </button>
              <a
                href={`mailto:${resume.email}?subject=Architect%20%2F%20Principal%20Engineer%20role`}
                className="gr-btn gr-btn-secondary"
                style={{ textDecoration: 'none' }}
                onClick={() => track('resume_email_click')}
              >
                <Mail size={15} aria-hidden="true" />
                Email me
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="resume-desk"
        >
          <ResumeSheet />
        </motion.div>
      </div>
    </section>
  )
}
