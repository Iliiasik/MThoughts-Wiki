import type { MDXComponents } from 'mdx/types';
import type { ComponentType } from 'react';
import type { Language } from '@/i18n/languages';

export interface Heading {
  id: string;
  text: string;
  depth: number;
}

export interface Document {
  default: ComponentType<{ components?: MDXComponents }>;
  headings: Heading[];
}

export const HOME = 'home';

const documents = import.meta.glob<Document>('../content/*/*.md');

export function loadDocument({ code }: Language, slug: string): Promise<Document> {
  const load = documents[`../content/${code}/${slug}.md`];
  if (!load) throw new Error(`There is no page src/content/${code}/${slug}.md`);
  return load();
}
