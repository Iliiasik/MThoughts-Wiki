import { type PageSlug, readPageText, useTranslation } from '@/i18n/translation';

export function PageName({ slug }: { slug: PageSlug }) {
  const { title, label = title } = readPageText(useTranslation().locale, slug);
  return label;
}
