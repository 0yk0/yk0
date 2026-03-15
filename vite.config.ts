import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypePrism from 'rehype-prism-plus'

export default defineConfig({
  plugins: [
    { enforce: 'pre', ...mdx({
      remarkPlugins: [
        remarkGfm, 
        remarkFrontmatter,
        remarkMdxFrontmatter
      ],
      rehypePlugins: [
        [rehypePrism, { ignoreMissing: true }]
      ],
    }) },
    react(),
    tailwindcss(),
  ],
})