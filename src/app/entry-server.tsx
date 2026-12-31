import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { addLanguage, LANGUAGES, readLanguage, removeLanguage } from '@/i18n/languages';
import { loadTranslation } from '@/i18n/translation';
import { describePath, type Head } from '@/lib/head';
import { PAGES } from '@/navigation';
import { BASE_PATH, SITE_ORIGIN } from '@/site';
import { routes } from './routes';

export interface RenderedPage {
  html: string;
  head: Head;
  tag: string;
  url: string;
  alternates: { tag: string; url: string }[];
}

const NOT_FOUND = '/404';
const localPaths = ['/', ...PAGES.map(({ slug }) => `/${slug}`)];

export const base = BASE_PATH;
// noinspection JSUnusedGlobalSymbols
export const paths = [
  NOT_FOUND,
  ...LANGUAGES.flatMap((language) => localPaths.map((path) => addLanguage(path, language))),
];

const handler = createStaticHandler(routes, { basename: import.meta.env.BASE_URL });

function createUrl(path: string): string {
  return `${SITE_ORIGIN}${BASE_PATH}${path}`;
}

export async function render(path: string): Promise<RenderedPage> {
  const context = await handler.query(new Request(createUrl(path)));
  if (context instanceof Response) throw new Error(`${path} answered with ${context.status}`);
  if (context.errors) throw Object.values(context.errors)[0];
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
  const { language, locale } = await loadTranslation(readLanguage(path));
  return {
    html,
    head: describePath(path, locale),
    tag: language.tag,
    url: createUrl(path),
    alternates:
      path === NOT_FOUND
        ? []
        : LANGUAGES.map((other) => ({ tag: other.tag, url: createUrl(addLanguage(removeLanguage(path), other)) })),
  };
}
