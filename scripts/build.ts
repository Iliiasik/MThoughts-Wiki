import { rm } from 'node:fs/promises';
import { build } from 'vite';
import { checkLinks } from './check-links.ts';
import { createSearchIndex } from './create-search-index.ts';
import { cutFonts } from './cut-fonts.ts';
import { cutGlyphs } from './cut-glyphs.ts';
import { prerender } from './prerender.ts';

const SITE = 'dist';
const SERVER = '.ssr';

await cutFonts('src');
await cutGlyphs('src');
await build();
await build({ build: { ssr: 'src/app/entry-server.tsx', outDir: SERVER, copyPublicDir: false } });
const pages = await prerender(SITE, `${SERVER}/entry-server.js`);
await rm(SERVER, { recursive: true });
checkLinks(pages);
await createSearchIndex(SITE);
console.log(`${pages.length} pages are ready in ${SITE}`);
