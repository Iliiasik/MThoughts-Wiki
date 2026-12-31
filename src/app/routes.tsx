import type { LoaderFunctionArgs, RouteObject } from 'react-router';
import { DocumentLayout } from '@/components/layout/DocumentLayout';
import { RootLayout } from '@/components/layout/RootLayout';
import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from '@/i18n/languages';
import { loadTranslation } from '@/i18n/translation';
import { type Document, HOME, loadDocument } from '@/lib/documents';
import { waitForLeave } from '@/lib/page-transition';
import { PAGES } from '@/navigation';
import { DocumentPage } from '@/pages/DocumentPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

const keepData = (): boolean => false;

function createRoute(language: Language): RouteObject {
  async function leaveForDocument(slug: string, args: LoaderFunctionArgs): Promise<Document> {
    const [document] = await Promise.all([loadDocument(language, slug), waitForLeave(args)]);
    return document;
  }

  return {
    path: language === DEFAULT_LANGUAGE ? '/' : language.code,
    loader: () => loadTranslation(language),
    shouldRevalidate: keepData,
    element: <RootLayout />,
    children: [
      {
        index: true,
        loader: (args) => leaveForDocument(HOME, args),
        shouldRevalidate: keepData,
        element: <HomePage />,
      },
      {
        element: <DocumentLayout />,
        children: PAGES.map((page) => ({
          path: page.slug,
          loader: (args) => leaveForDocument(page.slug, args),
          shouldRevalidate: keepData,
          element: <DocumentPage key={`${language.code}/${page.slug}`} page={page} />,
        })),
      },
      { path: '*', loader: waitForLeave, element: <NotFoundPage /> },
    ],
  };
}

export const routes: RouteObject[] = LANGUAGES.map(createRoute);
