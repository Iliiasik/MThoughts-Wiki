import { Link, type LinkProps } from 'react-router';
import { addLanguage } from '@/i18n/languages';
import { useTranslation } from '@/i18n/translation';

interface PageLinkProps extends LinkProps {
  to: string;
}

export function PageLink({ to, ...props }: PageLinkProps) {
  return <Link to={addLanguage(to, useTranslation().language)} {...props} />;
}
