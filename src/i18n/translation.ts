import { createContext, useContext } from 'react';
import { loadGlyphs } from '@/lib/pixel-font';
import { DEFAULT_LANGUAGE, type Language } from './languages';
import type english from './locales/en.json';

export type Locale = typeof english;
export type PageSlug = keyof Locale['pages'];
export type OptionId = keyof Locale['options'];

interface PageText {
  title: string;
  label?: string;
  description: string;
}

export interface Translation {
  language: Language;
  locale: Locale;
}

const locales = import.meta.glob<Locale>('./locales/*.json', { import: 'default' });

export const TranslationContext = createContext<Translation>({ language: DEFAULT_LANGUAGE, locale: {} as Locale });

export async function loadTranslation(language: Language): Promise<Translation> {
  const [locale] = await Promise.all([locales[`./locales/${language.code}.json`](), loadGlyphs(language.code)]);
  return { language, locale };
}

export function useTranslation(): Translation {
  return useContext(TranslationContext);
}

export function readPageText(locale: Locale, slug: PageSlug): PageText {
  return locale.pages[slug];
}
