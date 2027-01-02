import type { Locale, PageSlug } from '@/i18n/translation';

export interface Page {
  slug: PageSlug;
}

export interface Section {
  id: keyof Locale['sections'];
  pages: Page[];
}

export const SECTIONS: Section[] = [
  {
    id: 'gameplay',
    pages: [
      { slug: 'comfort-system' },
      { slug: 'well-rested' },
      { slug: 'sleep-overlay' },
      { slug: 'player-statistics' },
      { slug: 'summary-screen' },
    ],
  },
  {
    id: 'customization',
    pages: [{ slug: 'themes' }, { slug: 'custom-facts' }, { slug: 'custom-achievements' }, { slug: 'languages' }],
  },
  {
    id: 'administration',
    pages: [{ slug: 'config' }, { slug: 'commands' }, { slug: 'for-servers' }, { slug: 'compatibility' }],
  },
  {
    id: 'developers',
    pages: [{ slug: 'kubejs' }, { slug: 'java-api' }, { slug: 'creating-a-theme' }],
  },
];

export const PAGES: Page[] = SECTIONS.flatMap(({ pages }) => pages);

export function findPage(path: string): Page | undefined {
  return PAGES.find(({ slug }) => path === `/${slug}`);
}
