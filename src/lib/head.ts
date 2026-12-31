import { removeLanguage } from '@/i18n/languages';
import { type Locale, readPageText } from '@/i18n/translation';
import { findPage } from '@/navigation';
import { SITE_NAME } from '@/site';

export interface Head {
  title: string;
  description: string;
}

export function describePath(path: string, locale: Locale): Head {
  const localPath = removeLanguage(path);
  if (localPath === '/') return { title: SITE_NAME, description: locale.interface.description };
  const page = findPage(localPath);
  if (!page) {
    return { title: `${locale.interface.notFound} | ${SITE_NAME}`, description: locale.interface.notFoundDescription };
  }
  const { title, description } = readPageText(locale, page.slug);
  return { title: `${title} | ${SITE_NAME}`, description };
}
