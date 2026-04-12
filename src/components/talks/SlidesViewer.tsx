import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ExternalLink, Loader } from 'lucide-react'
import { Document, Page, pdfjs } from 'react-pdf'
import 'react-pdf/dist/Page/AnnotationLayer.css'
import 'react-pdf/dist/Page/TextLayer.css'

// Worker must be configured in the same module as <Document> / <Page>
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

interface SlidesViewerProps {
  slidesUrl: string
  talkTitle: string
  onClose: () => void
}

export function SlidesViewer({ slidesUrl, talkTitle, onClose }: SlidesViewerProps) {
  const [numPages, setNumPages] = useState<number>(0)
  const [pageNumber, setPageNumber] = useState<number>(1)
  const [pageWidth, setPageWidth] = useState<number>(800)

  // Responsive page width: fill ~88vw up to 960px
  useEffect(() => {
    function calcWidth() {
      setPageWidth(Math.min(window.innerWidth * 0.88, 960))
    }
    calcWidth()
    window.addEventListener('resize', calcWidth)
    return () => window.removeEventListener('resize', calcWidth)
  }, [])

  const prev = useCallback(() => {
    setPageNumber((p) => Math.max(1, p - 1))
  }, [])

  const next = useCallback(() => {
    setPageNumber((p) => Math.min(numPages, p + 1))
  }, [numPages])

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape')     onClose()
      if (e.key === 'ArrowLeft')  prev()
      if (e.key === 'ArrowRight') next()
    }
    document.addEventListener('keydown', handleKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, prev, next])

  function onDocumentLoadSuccess({ numPages: n }: { numPages: number }) {
    setNumPages(n)
    setPageNumber(1)
  }

  return createPortal(
    <AnimatePresence>
      <motion.div
        key="slides-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[999] flex flex-col items-center justify-center"
        style={{ backgroundColor: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(6px)' }}
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-label={`Slides viewer: ${talkTitle}`}
      >
        {/* Top bar */}
        <div
          className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 py-3"
          style={{ background: 'rgba(0,0,0,0.4)' }}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-sm font-medium truncate max-w-xs" style={{ color: 'rgba(255,255,255,0.85)' }}>
            {talkTitle}
          </span>
          <div className="flex items-center gap-3">
            <a
              href={slidesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded transition-colors"
              style={{
                color: '#ffffff',
                background: 'rgba(255,255,255,0.15)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.25)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(255,255,255,0.15)' }}
            >
              <ExternalLink size={12} />
              Open PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded transition-colors"
              style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer' }}
              aria-label="Close slides viewer"
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.25)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.15)' }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Prev arrow */}
        {numPages > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev() }}
            disabled={pageNumber <= 1}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors"
            style={{
              color: '#ffffff',
              background: pageNumber <= 1 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.15)',
              border: 'none',
              cursor: pageNumber <= 1 ? 'not-allowed' : 'pointer',
              opacity: pageNumber <= 1 ? 0.4 : 1,
            }}
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* PDF canvas — stop click from bubbling to backdrop */}
        <div
          className="flex items-center justify-center overflow-auto"
          style={{ maxHeight: 'calc(100vh - 100px)', marginTop: '52px' }}
          onClick={(e) => e.stopPropagation()}
        >
          <Document
            file={slidesUrl}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="flex flex-col items-center justify-center gap-3" style={{ color: 'rgba(255,255,255,0.6)', minWidth: 300, minHeight: 200 }}>
                <Loader size={28} className="animate-spin" />
                <span className="text-sm">Loading slides…</span>
              </div>
            }
            error={
              <div className="flex flex-col items-center justify-center gap-2 text-center p-8" style={{ color: 'rgba(255,255,255,0.6)', minWidth: 300 }}>
                <span className="text-sm">Could not load PDF.</span>
                <a href={slidesUrl} target="_blank" rel="noopener noreferrer" className="text-xs underline" style={{ color: 'rgba(255,255,255,0.8)' }}>
                  Open directly
                </a>
              </div>
            }
          >
            <motion.div
              key={pageNumber}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.18 }}
            >
              <Page
                pageNumber={pageNumber}
                width={pageWidth}
                renderTextLayer={false}
                renderAnnotationLayer={false}
              />
            </motion.div>
          </Document>
        </div>

        {/* Next arrow */}
        {numPages > 1 && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next() }}
            disabled={pageNumber >= numPages}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors"
            style={{
              color: '#ffffff',
              background: pageNumber >= numPages ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.15)',
              border: 'none',
              cursor: pageNumber >= numPages ? 'not-allowed' : 'pointer',
              opacity: pageNumber >= numPages ? 0.4 : 1,
            }}
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>
        )}

        {/* Bottom counter */}
        {numPages > 0 && (
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <span
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{ color: '#ffffff', background: 'rgba(255,255,255,0.15)' }}
            >
              {pageNumber} / {numPages}
            </span>
          </div>
        )}
      </motion.div>
    </AnimatePresence>,
    document.body,
  )
}
