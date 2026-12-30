import mdx from '@mdx-js/rollup';
import rehypeShiki from '@shikijs/rehype';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import { createCssVariablesTheme } from 'shiki';
import { defineConfig } from 'vite';
import { imagetools } from 'vite-imagetools';
import { rehypeHeadings } from './plugins/rehype-headings.ts';
import { remarkCodeFile } from './plugins/remark-code-file.ts';

const codeTheme = createCssVariablesTheme({ name: 'midnight', variablePrefix: '--code-' });

export default defineConfig({
  base: '/MThoughts-Wiki/',
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        remarkPlugins: [remarkGfm, remarkCodeFile],
        rehypePlugins: [
          rehypeSlug,
          rehypeHeadings,
          [
            rehypeShiki,
            {
              theme: codeTheme,
              langs: ['js', 'json', 'java'],
              defaultLanguage: 'text',
              parseMetaString: (meta: string) => (meta === 'no-copy' ? { 'data-no-copy': true } : {}),
            },
          ],
        ],
      }),
    },
    react(),
    tailwindcss(),
    imagetools(),
  ],
  resolve: { alias: { '@': '/src' } },
});
