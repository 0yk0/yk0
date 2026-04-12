import { motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { PageBreadcrumb } from '../ui/PageBreadcrumb.tsx'
import { track } from '../../lib/analytics.ts'

const RESUME_PDF = '/Yatheesh_Konduru_Resume.pdf'

export function ResumePreview() {
  return (
    <section aria-label="Resume">
      {/* Page header breadcrumb band */}
      <PageBreadcrumb crumbs={[{ label: 'Resume' }]} />

      <div className="gr-container py-12 md:py-16">
        {/* Page title + download button */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-8">
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{ fontFamily: 'Georgia, serif', color: 'var(--gr-brown)' }}
          >
            Resume
          </h1>
          <a
            href={RESUME_PDF}
            download
            className="gr-btn gr-btn-secondary self-start sm:self-auto"
            style={{ textDecoration: 'none' }}
            aria-label="Download resume PDF"
            onClick={() => track('resume_download', { location: 'header_button' })}
          >
            <Download size={15} aria-hidden="true" />
            Download PDF
          </a>
        </div>

        {/* PDF embed */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="gr-card overflow-hidden"
        >
          <iframe
            src={`${RESUME_PDF}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
            title="Yatheesh Konduru Resume"
            className="w-full border-0"
            style={{ height: 'min(80vh, 1000px)' }}
          />
        </motion.div>
        <p className="mt-3 text-xs text-center" style={{ color: 'var(--gr-mocha)' }}>
          If the PDF does not render,{' '}
          <a
            href={RESUME_PDF}
            download
            className="hover:underline"
            style={{ color: 'var(--gr-link)' }}
            onClick={() => track('resume_download', { location: 'fallback_link' })}
          >
            download it directly
          </a>.
        </p>
      </div>
    </section>
  )
}
