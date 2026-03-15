import type { MDXComponents } from 'mdx/types'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // Headings
    h1: ({ children }) => (
      <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-primary)] mt-16 mb-8 leading-tight first:mt-0 scroll-mt-20">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mt-16 mb-6 pb-4 border-b-2 border-[var(--accent)] leading-tight scroll-mt-20 relative group">
        <span className="absolute -left-8 text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity">#</span>
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mt-12 mb-5 leading-snug scroll-mt-20 relative group pl-4 border-l-4 border-[var(--accent)]">
        <span className="absolute -left-8 text-[var(--accent)] opacity-0 group-hover:opacity-100 transition-opacity text-xl">#</span>
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl md:text-2xl font-semibold text-[var(--text-primary)] mt-10 mb-4 scroll-mt-20 relative group flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-[var(--accent)] flex-shrink-0"></span>
        {children}
      </h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg md:text-xl font-semibold text-[var(--text-primary)] mt-8 mb-3 scroll-mt-20 uppercase tracking-wide text-[var(--text-secondary)]">
        {children}
      </h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base md:text-lg font-semibold text-[var(--text-secondary)] mt-6 mb-3 scroll-mt-20 italic">
        {children}
      </h6>
    ),
    
    // Paragraphs
    p: ({ children }) => (
      <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
        {children}
      </p>
    ),
    
    // Links
    a: ({ href, children }) => (
      <a 
        href={href} 
        className="text-[var(--accent)] font-medium no-underline hover:underline transition-colors"
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    ),
    
    // Lists
    ul: ({ children }) => (
      <ul className="text-[var(--text-secondary)] my-6 space-y-3 list-none ml-0">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="text-[var(--text-secondary)] my-6 space-y-3 list-none ml-0 counter-reset-[item]">
        {children}
      </ol>
    ),
    li: ({ children, ...props }) => {
      const isOrdered = props.parentName === 'ol'
      
      return (
        <li className="text-lg text-[var(--text-secondary)] leading-relaxed pl-8 relative group">
          <span className={`absolute left-0 top-1 flex items-center justify-center ${isOrdered ? 'counter-increment-[item] before:content-[counter(item)"."] w-6 h-6 text-sm font-semibold text-[var(--accent)]' : 'w-5 h-5'}`}>
            {!isOrdered && (
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] group-hover:scale-125 transition-transform"></span>
            )}
          </span>
          {children}
        </li>
      )
    },
    
    // Code
    code: ({ children, className }) => {
      const isInline = !className
      
      if (isInline) {
        return (
          <code className="text-[var(--accent)] bg-[var(--bg-secondary)] px-2 py-0.5 rounded text-sm font-mono border border-[var(--border)]">
            {children}
          </code>
        )
      }
      
      // Extract language from className (e.g., "language-typescript")
      const language = className ? className.replace('language-', '') : ''
      
      return (
        <code className={className} data-language={language}>
          {children}
        </code>
      )
    },
    pre: ({ children }) => {
      // Extract language from code element if present
      const code = children as { props?: { className?: string; 'data-language'?: string } }
      const language = code?.props?.className?.replace('language-', '') || code?.props?.['data-language'] || ''
      
      const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
        const button = e.currentTarget
        const pre = button.parentElement?.nextElementSibling
        const codeText = pre?.textContent || ''
        
        try {
          await navigator.clipboard.writeText(codeText)
          button.textContent = '✓ Copied!'
          button.classList.add('text-green-400')
          setTimeout(() => {
            button.textContent = 'Copy'
            button.classList.remove('text-green-400')
          }, 2000)
        } catch (err) {
          console.error('Failed to copy:', err)
          button.textContent = 'Failed'
          setTimeout(() => {
            button.textContent = 'Copy'
          }, 2000)
        }
      }
      
      return (
        <div className="code-block-wrapper my-8 group">
          {language && (
            <div className="code-block-header bg-[#2d2d2d] border border-b-0 border-[#3d3d3d] rounded-t-lg px-4 py-2.5 flex items-center justify-between">
              <span className="text-xs font-semibold text-[#808080] uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#656464]"></span>
                {language}
              </span>
              <button
                onClick={handleCopy}
                className="text-xs text-[#808080] hover:text-[#d4d4d4] transition-all px-3 py-1 rounded hover:bg-[#3d3d3d] font-medium opacity-0 group-hover:opacity-100"
                aria-label="Copy code to clipboard"
              >
                Copy
              </button>
            </div>
          )}
          <pre className={`bg-[#1e1e1e] border border-[#3d3d3d] ${language ? 'rounded-b-lg' : 'rounded-lg'} p-6 overflow-x-auto shadow-2xl relative text-sm leading-relaxed`}>
            {children}
          </pre>
        </div>
      )
    },
    
    // Blockquote
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[var(--accent)] bg-[var(--bg-secondary)] rounded-r-lg my-8 relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-1 h-full bg-[var(--accent)] group-hover:w-2 transition-all duration-300"></div>
        <div className="pl-6 pr-4 py-4 relative">
          <div className="absolute -top-2 -left-2 text-6xl text-[var(--accent)] opacity-10 font-serif leading-none">"</div>
          <div className="relative z-10">
            {children}
          </div>
        </div>
      </blockquote>
    ),
    
    // Tables
    table: ({ children }) => (
      <div className="my-10 overflow-hidden rounded-lg border border-[var(--border)] shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            {children}
          </table>
        </div>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-[var(--bg-secondary)] border-b-2 border-[var(--accent)]">
        {children}
      </thead>
    ),
    tbody: ({ children }) => (
      <tbody className="divide-y divide-[var(--border)]">
        {children}
      </tbody>
    ),
    tr: ({ children }) => (
      <tr className="hover:bg-[var(--bg-secondary)] transition-colors duration-150">
        {children}
      </tr>
    ),
    th: ({ children }) => (
      <th className="text-[var(--text-primary)] font-semibold text-left p-4 uppercase text-sm tracking-wider">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="text-[var(--text-secondary)] p-4 text-base">
        {children}
      </td>
    ),
    
    // Strong/Bold
    strong: ({ children }) => {
      // Check if this is a special badge like "✅ Good", "❌ Bad", etc.
      const text = String(children)
      
      // Special styling for common patterns
      if (text.match(/^(Before|After|Example|Note|Warning|Tip|Important):/i)) {
        const type = text.split(':')[0].toLowerCase()
        const colors: Record<string, string> = {
          before: 'bg-red-500/10 text-red-400 border-red-500/30',
          after: 'bg-green-500/10 text-green-400 border-green-500/30',
          example: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
          note: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30',
          warning: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
          tip: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
          important: 'bg-pink-500/10 text-pink-400 border-pink-500/30',
        }
        
        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-sm font-semibold border ${colors[type] || 'bg-[var(--accent)]/10 text-[var(--accent)] border-[var(--accent)]/30'}`}>
            {children}
          </span>
        )
      }
      
      return (
        <strong className="text-[var(--text-primary)] font-semibold">
          {children}
        </strong>
      )
    },
    
    // Emphasis/Italic
    em: ({ children }) => (
      <em className="text-[var(--text-secondary)] italic">
        {children}
      </em>
    ),
    
    // Horizontal Rule
    hr: () => (
      <div className="my-16 relative">
        <hr className="border-0 h-px bg-gradient-to-r from-transparent via-[var(--border)] to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[var(--accent)]"></div>
      </div>
    ),
    
    // Images
    img: ({ src, alt }) => (
      <img 
        src={src} 
        alt={alt || ''} 
        className="rounded-lg shadow-lg my-8 w-full"
      />
    ),
    
    ...components,
  }
}
