import { Link, type LinkProps } from 'react-router';
import { addLanguage, type Language } from '@/i18n/languages';
import { useTranslation } from '@/i18n/translation';
import { loadDocument } from '@/lib/documents';
import { findPage } from '@/navigation';

function preload(path: string, language: Language): void {
  const page = findPage(path.split('#')[0]);
  if (page) void loadDocument(language, page.slug);
}

interface PageLinkProps extends LinkProps {
  to: string;
}

export function PageLink({ to, ...props }: PageLinkProps) {
  const { language } = useTranslation();
  return <Link to={addLanguage(to, language)} onPointerEnter={() => preload(to, language)} {...props} />;
}
