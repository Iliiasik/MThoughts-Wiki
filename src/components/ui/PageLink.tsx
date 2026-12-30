import { Link, type LinkProps } from 'react-router';
import { loadDocument } from '@/lib/documents';
import { PAGES } from '@/navigation';

function preload(path: string): void {
  const slug = path.split('#')[0].slice(1);
  if (PAGES.some((page) => page.slug === slug)) void loadDocument(slug);
}

interface PageLinkProps extends LinkProps {
  to: string;
}

export function PageLink({ to, ...props }: PageLinkProps) {
  return <Link to={to} onPointerEnter={() => preload(to)} {...props} />;
}
