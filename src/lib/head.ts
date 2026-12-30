import { findPage } from '@/navigation';
import { SITE_DESCRIPTION, SITE_NAME } from '@/site';

export interface Head {
  title: string;
  description: string;
}

export function describePath(path: string): Head {
  if (path === '/') return { title: SITE_NAME, description: SITE_DESCRIPTION };
  const page = findPage(path);
  if (!page) return { title: `Page not found | ${SITE_NAME}`, description: 'This page does not exist.' };
  return { title: `${page.title} | ${SITE_NAME}`, description: page.description };
}
