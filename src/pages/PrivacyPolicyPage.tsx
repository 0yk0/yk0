import { motion } from 'framer-motion'
import { SEO } from '../components/seo/SEO.tsx'
import { Shield } from 'lucide-react'

export function PrivacyPolicyPage() {
  const lastUpdated = 'April 12, 2026'

  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Privacy policy for yk0.in — how analytics data is collected and used."
        url="/privacy"
      />

      <div className="gr-container" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <motion.article
          className="max-w-2xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4"
            style={{ backgroundColor: '#EDE9FE', color: '#5b21b6', border: '1px solid #8B5CF6' }}
          >
            <Shield size={13} />
            Legal
          </div>

          <h1
            className="mb-2 text-3xl md:text-4xl font-extrabold leading-tight"
            style={{ color: 'var(--text)' }}
          >
            Privacy Policy
          </h1>
          <p className="mb-10 text-sm" style={{ color: 'var(--text-subtle)' }}>
            Last updated: {lastUpdated}
          </p>

          <Section title="Overview">
            <p>
              This site (<strong>yk0.in</strong>) is a personal portfolio and blog. It does not sell
              products, require account registration, or collect personally identifiable information
              through forms beyond what you voluntarily submit via the contact form.
            </p>
            <p className="mt-3">
              To understand how visitors use this site and improve the experience, anonymous
              session-replay and behavioural analytics are collected using{' '}
              <strong>Microsoft Clarity</strong>.
            </p>
          </Section>

          <Section title="Analytics — Microsoft Clarity">
            <p>
              This site uses{' '}
              <a
                href="https://clarity.microsoft.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--link)' }}
              >
                Microsoft Clarity
              </a>
              , a behavioural analytics tool provided by Microsoft Corporation. Clarity captures:
            </p>
            <ul className="mt-3 ml-4 space-y-1.5 list-disc" style={{ color: 'var(--text-body)' }}>
              <li>Anonymised session replays (mouse movement, clicks, scrolls)</li>
              <li>Heatmaps aggregated across all visitors</li>
              <li>Page views, referrer information, and general device/browser type</li>
              <li>Custom events (e.g. blog post views, resume downloads) tagged with non-personal metadata such as post slug or page name</li>
            </ul>
            <p className="mt-3">
              Clarity does <strong>not</strong> collect your name, email address, or any other
              directly identifying information. IP addresses are anonymised by Microsoft before
              storage.
            </p>
            <p className="mt-3">
              Data is processed by Microsoft under their privacy terms. You can review Microsoft's
              privacy statement at{' '}
              <a
                href="https://privacy.microsoft.com/privacystatement"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--link)' }}
              >
                privacy.microsoft.com
              </a>
              .
            </p>
          </Section>

          <Section title="Cookies">
            <p>
              Microsoft Clarity sets first-party cookies to distinguish sessions and prevent
              duplicate counting. No advertising or tracking cookies from third parties are used on
              this site.
            </p>
            <p className="mt-3">
              You can block or delete cookies at any time through your browser settings. Doing so
              will not affect your ability to browse this site.
            </p>
          </Section>

          <Section title="Contact form">
            <p>
              If you use the contact form, your name, email, and message are sent directly to my
              inbox via{' '}
              <a
                href="https://formspree.io"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--link)' }}
              >
                Formspree
              </a>
              . This information is used solely to respond to your enquiry and is not stored beyond
              what Formspree retains under their own{' '}
              <a
                href="https://formspree.io/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--link)' }}
              >
                privacy policy
              </a>
              .
            </p>
          </Section>

          <Section title="Data retention &amp; your rights">
            <p>
              No personal data is stored on servers controlled by this site. Analytics data held by
              Microsoft Clarity is subject to Microsoft's own retention and deletion policies.
            </p>
            <p className="mt-3">
              If you have questions about data collected via Clarity, you can contact Microsoft
              directly or reach me at{' '}
              <a
                href="mailto:yatheesh.konduru@outlook.com"
                style={{ color: 'var(--link)' }}
              >
                yatheesh.konduru@outlook.com
              </a>
              .
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              This policy may be updated occasionally. The "Last updated" date at the top of the
              page will always reflect the most recent revision.
            </p>
          </Section>
        </motion.article>
      </div>
    </>
  )
}

interface SectionProps {
  title: string
  children: React.ReactNode
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-10">
      <h2
        className="mb-3 text-xs font-bold uppercase tracking-widest"
        style={{ color: 'var(--text-subtle)' }}
      >
        {title}
      </h2>
      <div
        className="text-sm leading-relaxed"
        style={{
          borderTop: '2px solid var(--border)',
          paddingTop: '1rem',
          color: 'var(--text-body)',
        }}
      >
        {children}
      </div>
    </section>
  )
}
