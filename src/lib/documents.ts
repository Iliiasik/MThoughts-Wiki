import type { MDXComponents } from 'mdx/types';
import type { ComponentType } from 'react';

export interface Heading {
  id: string;
  text: string;
  depth: number;
}

export interface Document {
  default: ComponentType<{ components?: MDXComponents }>;
  headings: Heading[];
}

const documents = import.meta.glob<Document>('../content/docs/*.mdx');

export function loadDocument(slug: string): Promise<Document> {
  const load = documents[`../content/docs/${slug}.mdx`];
  if (!load) throw new Error(`src/navigation.ts lists "${slug}", but src/content/docs/${slug}.mdx does not exist`);
  return load();
}
