import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { describePath, type Head } from '@/lib/head';
import { PAGES } from '@/navigation';
import { BASE_PATH, SITE_ORIGIN } from '@/site';
import { routes } from './routes';

export interface RenderedPage {
  html: string;
  head: Head;
  url: string;
}

export const base = BASE_PATH;
export const paths = ['/', '/404', ...PAGES.map(({ slug }) => `/${slug}`)];

const handler = createStaticHandler(routes, { basename: import.meta.env.BASE_URL });

export async function render(path: string): Promise<RenderedPage> {
  const url = `${SITE_ORIGIN}${BASE_PATH}${path}`;
  const context = await handler.query(new Request(url));
  if (context instanceof Response) throw new Error(`${path} answered with ${context.status}`);
  if (context.errors) throw Object.values(context.errors)[0];
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
  return { html, head: describePath(path), url };
}
