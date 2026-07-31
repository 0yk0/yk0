import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import { track } from '../../lib/analytics.ts'

const RESUME_PDF = '/Yatheesh_Konduru_Resume.pdf'

export function ResumePreview() {
  return (
    <section aria-label="Resume">
      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#FCE7F3', color: '#9d174d', border: '1px solid #EC4899' }}
          >
            <FileText size={13} />
            Resume
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-extrabold"
              style={{ color: 'var(--text)' }}
            >
              Resume
            </h1>
            <a
              href={RESUME_PDF}
              download
              className="gr-btn gr-btn-primary self-start sm:self-auto"
              style={{ textDecoration: 'none' }}
              aria-label="Download resume PDF"
              onClick={() => track('resume_download', { location: 'header_button' })}
            >
              <Download size={15} aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="gr-card overflow-hidden"
        >
          <iframe
            src={`${RESUME_PDF}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title="Yatheesh Konduru Resume"
            className="w-full border-0"
            style={{ height: 'min(80vh, 1000px)' }}
          />
        </motion.div>
        <p className="mt-4 text-sm text-center" style={{ color: 'var(--text-muted)' }}>
          If the PDF does not render,{' '}
          <a
            href={RESUME_PDF}
            download
            className="font-semibold hover:underline"
            style={{ color: '#2563EB' }}
            onClick={() => track('resume_download', { location: 'fallback_link' })}
          >
            download it directly
          </a>.
        </p>
      </div>
    </section>
  )
}
