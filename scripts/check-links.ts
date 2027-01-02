import type { PrerenderedPage } from './prerender.ts';

const ORIGIN = 'https://wiki.local';

interface LinkedPage {
  ids: Set<string>;
  links: string[];
}

export function checkLinks(prerendered: PrerenderedPage[]): void {
  const pages = new Map(prerendered.map(({ address, html }) => [address, readPage(html)]));
  const broken = [...pages].flatMap(([address, { links }]) =>
    links.filter((link) => isBroken(pages, new URL(link, ORIGIN + address))).map((link) => `${address} -> ${link}`),
  );
  if (broken.length > 0) throw new Error(`Broken links:\n${broken.join('\n')}`);
}

function readPage(html: string): LinkedPage {
  return {
    ids: new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)),
    links: [...html.matchAll(/<a\s[^>]*?href="([^"]+)"/g)].map(([, link]) => link.replaceAll('&amp;', '&')),
  };
}

function isBroken(pages: Map<string, LinkedPage>, target: URL): boolean {
  if (target.origin !== ORIGIN) return false;
  const page = pages.get(target.pathname);
  const anchor = decodeURIComponent(target.hash.slice(1));
  return !page || (anchor !== '' && !page.ids.has(anchor));
}
