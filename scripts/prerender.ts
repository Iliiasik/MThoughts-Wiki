import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import type { RenderedPage } from '@/app/entry-server';

interface ServerEntry {
  paths: string[];
  render(path: string): Promise<RenderedPage>;
}

export interface PrerenderedPage {
  address: string;
  html: string;
}

export async function prerender(directory: string, serverEntry: string): Promise<PrerenderedPage[]> {
  const { paths, render }: ServerEntry = await import(pathToFileURL(resolve(serverEntry)).href);
  const template = await readFile(join(directory, 'index.html'), 'utf8');
  return Promise.all(
    paths.map(async (path) => {
      const page = await render(path);
      const html = fillTemplate(template, page);
      const file = join(directory, path.endsWith('/') ? `${path}index.html` : `${path}.html`);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
      return { address: new URL(page.url).pathname, html };
    }),
  );
}

function fillTemplate(template: string, { html, head, tag, url, alternates }: RenderedPage): string {
  const title = escapeHtml(head.title);
  const description = escapeHtml(head.description);
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates.map((other) => `<link rel="alternate" hreflang="${other.tag}" href="${other.url}" />`),
    '<meta property="og:type" content="website" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
  ];
  return template
    .replace('<html lang="en">', `<html lang="${tag}">`)
    .replace(/<title>.*<\/title>/, () => `<title>${title}</title>`)
    .replace('<!--head-->', () => tags.join('\n    '))
    .replace('<!--app-->', () => html);
}

function escapeHtml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');
}
