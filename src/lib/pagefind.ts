import { removeLanguage } from '@/i18n/languages';
import { BASE_PATH } from '@/site';

export interface Hit {
  page: string;
  section?: string;
  path: string;
  excerpt: string;
}

interface Section {
  title: string;
  url: string;
  excerpt: string;
}

interface FoundPage {
  meta: { title: string };
  sub_results: Section[];
}

interface Match {
  data(): Promise<FoundPage>;
}

interface SearchIndex {
  init(): Promise<void>;
  destroy(): Promise<void>;
  debouncedSearch(query: string): Promise<{ results: Match[] } | null>;
}

const MAX_PAGES = 5;
const MAX_SECTIONS_PER_PAGE = 2;
const INDEX_URL = `${BASE_PATH}/pagefind/pagefind.js`;

let searchIndex: Promise<SearchIndex> | undefined;
let indexLanguage: string | undefined;

function loadIndex(): Promise<SearchIndex> {
  searchIndex ??= import(/* @vite-ignore */ INDEX_URL).catch((error: unknown) => {
    searchIndex = undefined;
    throw error;
  });
  return searchIndex as Promise<SearchIndex>;
}

async function openIndex(): Promise<SearchIndex> {
  const index = await loadIndex();
  const { lang } = document.documentElement;
  if (indexLanguage && indexLanguage !== lang) {
    await index.destroy();
    await index.init();
  }
  indexLanguage = lang;
  return index;
}

function compareTitles(query: string): (first: Section, second: Section) => number {
  const rank = ({ title }: Section): number => Number(title.toLowerCase().includes(query.toLowerCase()));
  return (first, second) => rank(second) - rank(first);
}

function createHit(page: string, { title, url, excerpt }: Section): Hit {
  return {
    page,
    section: title === page ? undefined : title,
    path: removeLanguage(url.replace(BASE_PATH, '').replace('.html', '')),
    excerpt,
  };
}

export async function findHits(query: string): Promise<Hit[] | null> {
  const index = await openIndex();
  const found = await index.debouncedSearch(query);
  if (!found) return null;
  const pages = await Promise.all(found.results.slice(0, MAX_PAGES).map((match) => match.data()));
  const byTitle = compareTitles(query);
  return pages
    .flatMap(({ meta, sub_results }) =>
      sub_results
        .toSorted(byTitle)
        .slice(0, MAX_SECTIONS_PER_PAGE)
        .map((section) => ({ page: meta.title, section })),
    )
    .sort((first, second) => byTitle(first.section, second.section))
    .map(({ page, section }) => createHit(page, section));
}
