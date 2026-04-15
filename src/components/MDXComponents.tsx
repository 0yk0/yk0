import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="text-4xl md:text-5xl font-bold text-[var(--gr-brown)] mt-16 mb-8 leading-tight first:mt-0 scroll-mt-20">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--gr-brown)] mt-16 mb-6 pb-4 border-b-2 border-[var(--gr-tan)] leading-tight scroll-mt-20 relative group">
        <span className="absolute -left-8 text-[var(--gr-green)] opacity-0 group-hover:opacity-100 transition-opacity">#</span>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl md:text-3xl font-bold text-[var(--gr-brown)] mt-12 mb-5 leading-snug scroll-mt-20 relative group pl-4 border-l-4 border-[var(--gr-green)]">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl md:text-2xl font-semibold text-[var(--gr-brown)] mt-10 mb-4 scroll-mt-20 relative group flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-[var(--gr-green)] flex-shrink-0"></span>
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg md:text-xl font-semibold text-[var(--gr-brown-light)] mt-8 mb-3 scroll-mt-20 uppercase tracking-wide">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base md:text-lg font-semibold text-[var(--gr-mocha)] mt-6 mb-3 scroll-mt-20 italic">
        {children}
      </h6>
    ),

    // Paragraphs
    p: ({ children }) => (
      <p className="text-lg text-[var(--gr-brown-mid)] leading-relaxed mb-6">
        {children}
      </p>
    ),

    // Links
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-[var(--gr-link)] font-medium no-underline hover:underline transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="text-[var(--gr-brown-mid)] my-6 space-y-3 list-none ml-0">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="text-[var(--gr-brown-mid)] my-6 space-y-3 list-none ml-0">
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="text-lg text-[var(--gr-brown-mid)] leading-relaxed pl-8 relative group">
        <span className="absolute left-0 top-2 w-5 h-5 flex items-center justify-center">
          <span className="w-2 h-2 rounded-full bg-[var(--gr-green)] group-hover:scale-125 transition-transform"></span>
        </span>
        {children}
      </li>
    ),

    // Code
    code: ({ children, className }) => {
      const isInline = !className

      if (isInline) {
        return (
          <code className="text-[var(--gr-brown)] bg-[var(--gr-cream-dark)] px-2 py-0.5 rounded text-sm font-mono border border-[var(--gr-tan)]">
            {children}
          </code>
        )
      }

      const language = className ? className.replace('language-', '') : ''

      return (
        <code className={className} data-language={language}>
          {children}
        </code>
      )
    },
    pre: ({ children }) => {
      const code = children as { props?: { className?: string; 'data-language'?: string } }
      const language = code?.props?.className?.replace('language-', '') || code?.props?.['data-language'] || ''

      const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const button = e.currentTarget
        const pre = button.parentElement?.nextElementSibling
        const codeText = pre?.textContent || ''
        const originalText = button.textContent

        try {
          await navigator.clipboard.writeText(codeText)
          button.textContent = '✓ Copied!'
          button.style.opacity = '1'
          setTimeout(() => {
            button.textContent = originalText ?? 'Copy'
          }, 2000)
        } catch (err) {
          console.error('Failed to copy:', err)
          button.textContent = 'Failed'
          button.style.opacity = '1'
          setTimeout(() => {
            button.textContent = originalText ?? 'Copy'
          }, 2000)
        }
      }

      return (
        <div className="code-block-wrapper my-8 group">
          {language && (
            <div
              className="code-block-header border border-b-0 rounded-t-lg px-4 py-2.5 flex items-center justify-between"
              style={{
                backgroundColor: 'var(--gr-code-bg-header)',
                borderColor: 'var(--gr-code-border)',
              }}
            >
              <span
                className="text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
                style={{
                  color: 'var(--gr-code-text-muted)',
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: 'var(--gr-code-text-muted)',
                  }}
                ></span>
                {language}
              </span>
              <button
                onClick={handleCopy}
                className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-all px-3 py-1 rounded"
                style={{
                  color: 'var(--gr-code-text)',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--gr-code-border)',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(0,0,0,0.1)'
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor = 'transparent'
                }}
                aria-label="Copy code to clipboard"
              >
                Copy
              </button>
            </div>
          )}
          <pre
            className={`border ${language ? 'rounded-b-lg' : 'rounded-lg'} p-6 overflow-x-auto shadow-lg relative text-sm leading-relaxed`}
            style={{
              backgroundColor: 'var(--gr-code-bg)',
              borderColor: 'var(--gr-code-border)',
              color: 'var(--gr-code-text)',
            }}
          >
            {children}
          </pre>
        </div>
      )
    },

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[var(--gr-green)] bg-[var(--gr-cream-dark)] rounded-r-lg my-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-[var(--gr-green)] group-hover:w-2 transition-all duration-300"></div>
        <div className="pl-6 pr-4 py-4 relative">
          <div className="absolute -top-2 -left-2 text-6xl text-[var(--gr-green)] opacity-10 font-serif leading-none">"</div>
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </blockquote>
    ),

    // Tables
    table: ({ children }) => (
      <div className="my-10 overflow-hidden rounded-lg border border-[var(--gr-tan)] shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            {children}
          </table>
        </div>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-[var(--gr-cream-dark)] border-b-2 border-[var(--gr-tan)]">
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-[var(--gr-tan)]">
        {children}
      </tbody>
    ),
    tr: ({ children }) => (
      <tr className="hover:bg-[var(--gr-cream-dark)] transition-colors duration-150">
        {children}
      </tr>
    ),
    th: ({ children }) => (
      <th className="text-[var(--gr-brown)] font-semibold text-left p-4 uppercase text-sm tracking-wider">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="text-[var(--gr-brown-mid)] p-4 text-base">
        {children}
      </td>
    ),

    // Strong/Bold
    strong: ({ children }) => {
      const text = String(children)

      if (text.match(/^(Before|After|Example|Note|Warning|Tip|Important):/i)) {
        const type = text.split(':')[0].toLowerCase()
        const colors: Record<string, string> = {
          before: 'bg-red-100 text-red-700 border-red-300',
          after: 'bg-green-100 text-green-700 border-green-300',
          example: 'bg-blue-100 text-blue-700 border-blue-300',
          note: 'bg-amber-100 text-amber-700 border-amber-300',
          warning: 'bg-orange-100 text-orange-700 border-orange-300',
          tip: 'bg-purple-100 text-purple-700 border-purple-300',
          important: 'bg-pink-100 text-pink-700 border-pink-300',
        }

        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-sm font-semibold border ${colors[type] || 'bg-[var(--gr-cream-dark)] text-[var(--gr-brown)] border-[var(--gr-tan)]'}`}>
            {children}
          </span>
        )
      }

      return (
        <strong className="text-[var(--gr-brown)] font-semibold">
          {children}
        </strong>
      )
    },

    // Emphasis/Italic
    em: ({ children }) => (
      <em className="text-[var(--gr-brown-light)] italic">
        {children}
      </em>
    ),

    // Horizontal Rule
    hr: () => (
      <div className="my-16 relative">
        <hr className="border-0 h-px bg-gradient-to-r from-transparent via-[var(--gr-tan)] to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--gr-green)]"></div>
      </div>
    ),

    // Images
    img: ({ src, alt }) => (
      <img
        src={src}
        alt={alt || ''}
        className="rounded-lg shadow-md my-8 w-full border border-[var(--gr-tan)]"
      />
    ),

    ...components,
  }
}
