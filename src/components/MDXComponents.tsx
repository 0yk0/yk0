import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="text-4xl md:text-5xl mt-16 mb-8 leading-tight first:mt-0 scroll-mt-20">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl md:text-4xl mt-16 mb-6 leading-tight scroll-mt-20 relative group">
        <span className="absolute -left-8 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color: 'var(--ink-subtle)', fontFamily: 'var(--font-mono)' }} aria-hidden="true">#</span>
        {children}
        <span className="sketch-rule mt-3 block" aria-hidden="true" />
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl md:text-3xl mt-12 mb-5 leading-snug scroll-mt-20 relative group pl-4" style={{ borderLeft: '3px solid var(--ink)' }}>
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl md:text-2xl mt-10 mb-4 scroll-mt-20 relative group flex items-center gap-3">
        <span
          className="flex-shrink-0"
          aria-hidden="true"
          style={{
            width: 10,
            height: 10,
            borderRadius: '48% 52% 45% 55% / 52% 46% 54% 48%',
            backgroundColor: 'var(--marker-strong)',
            border: '1.5px solid var(--ink)',
          }}
        />
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg md:text-xl mt-8 mb-3 scroll-mt-20 uppercase tracking-wide" style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-soft)' }}>
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base md:text-lg mt-6 mb-3 scroll-mt-20 italic" style={{ fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
        {children}
      </h6>
    ),

    // Paragraphs
    p: ({ children }) => (
      <p className="text-base leading-relaxed mb-6" style={{ color: 'var(--ink-soft)' }}>
        {children}
      </p>
    ),

    // Links
    a: ({ href, children }) => (
      <a
        href={href}
        className="no-underline hover:underline"
        style={{ color: 'var(--ink)', fontWeight: 500 }}
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),

    // Lists
    ul: ({ children }) => (
      <ul className="my-6 space-y-3 list-none ml-0 p-0" style={{ color: 'var(--ink-soft)' }}>
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-6 space-y-3 list-none ml-0 p-0" style={{ color: 'var(--ink-soft)' }}>
        {children}
      </ol>
    ),
    li: ({ children }) => (
      <li className="text-base leading-relaxed pl-8 relative group" style={{ color: 'var(--ink-soft)' }}>
        <span className="absolute left-0 top-2.5 flex items-center justify-center" aria-hidden="true">
          <span
            className="w-2.5 h-2.5 group-hover:scale-125 transition-transform"
            style={{
              borderRadius: '48% 52% 45% 55% / 52% 46% 54% 48%',
              backgroundColor: 'var(--marker-strong)',
              border: '1.5px solid var(--ink)',
            }}
          />
        </span>
        {children}
      </li>
    ),

    // Code
    code: ({ children, className }) => {
      const isInline = !className

      if (isInline) {
        return (
          <code
            className="px-2 py-0.5 text-sm"
            style={{
              color: 'var(--code-inline-text)',
              backgroundColor: 'var(--code-inline-bg)',
              border: '1.5px solid var(--ink)',
              borderRadius: '7px 10px 6px 9px / 9px 6px 10px 7px',
            }}
          >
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
        <div className="code-block-wrapper group">
          <div className="code-block-header">
            <span className="flex items-center gap-2">
              <span
                aria-hidden="true"
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: '48% 52% 45% 55% / 52% 46% 54% 48%',
                  border: '1.5px solid var(--ink-muted)',
                  display: 'inline-block',
                }}
              />
              {language || 'code'}
            </span>
            <button
              onClick={handleCopy}
              className="opacity-60 group-hover:opacity-100 transition-opacity"
              aria-label="Copy code to clipboard"
            >
              Copy
            </button>
          </div>
          <pre>
            {children}
          </pre>
        </div>
      )
    },

    // Blockquote
    blockquote: ({ children }) => (
      <blockquote
        className="my-8 relative"
        style={{
          borderLeft: '3px solid var(--ink)',
          background: 'var(--paper-inset)',
          borderRadius: '3px 14px 16px 3px / 3px 18px 12px 3px',
        }}
      >
        <div className="pl-6 pr-4 py-4 relative">
          <div
            className="absolute -top-2 -left-2 text-6xl leading-none opacity-20 select-none"
            style={{ color: 'var(--ink)', fontFamily: 'var(--font-hand)' }}
            aria-hidden="true"
          >
            &ldquo;
          </div>
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </blockquote>
    ),

    // Tables
    table: ({ children }) => (
      <div className="mdx-table">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            {children}
          </table>
        </div>
      </div>
    ),
    thead: ({ children }) => (
      <thead style={{ backgroundColor: 'var(--paper-deep)', borderBottom: '2px solid var(--ink)' }}>
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody>
        {children}
      </tbody>
    ),
    tr: ({ children }) => (
      <tr className="transition-colors duration-150">
        {children}
      </tr>
    ),
    th: ({ children }) => (
      <th
        className="text-left p-4 uppercase text-sm tracking-wider"
        style={{ color: 'var(--ink)', fontFamily: 'var(--font-mono)', borderBottom: '1.5px solid var(--ink)' }}
      >
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="p-4 text-base" style={{ color: 'var(--ink-soft)', borderBottom: '1px solid var(--ink-line)' }}>
        {children}
      </td>
    ),

    // Strong/Bold
    strong: ({ children }) => {
      const text = String(children)

      if (text.match(/^(Before|After|Example|Note|Warning|Tip|Important):/i)) {
        const type = text.split(':')[0].toLowerCase()
        const stampClasses: Record<string, string> = {
          before: 'mdx-stamp--before',
          after: 'mdx-stamp--after',
          example: 'mdx-stamp--example',
          note: 'mdx-stamp--note',
          warning: 'mdx-stamp--warning',
          tip: 'mdx-stamp--tip',
          important: 'mdx-stamp--important',
        }

        return (
          <span className={`mdx-stamp ${stampClasses[type] || ''}`}>
            {children}
          </span>
        )
      }

      return (
        <strong style={{ color: 'var(--ink)', fontWeight: 700 }}>
          {children}
        </strong>
      )
    },

    // Emphasis/Italic
    em: ({ children }) => (
      <em className="italic" style={{ color: 'var(--ink-soft)' }}>
        {children}
      </em>
    ),

    // Horizontal Rule
    hr: () => (
      <div className="mdx-hr">
        <div className="sketch-rule" aria-hidden="true" />
      </div>
    ),

    // Images
    img: ({ src, alt }) => (
      <span className="sketch-photo sketch-photo--contain my-8">
        <img src={src} alt={alt || ''} />
      </span>
    ),

    ...components,
  }
}
