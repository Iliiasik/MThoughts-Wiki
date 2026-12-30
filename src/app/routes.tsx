import type { LoaderFunctionArgs, RouteObject } from 'react-router';
import { DocumentLayout } from '@/components/layout/DocumentLayout';
import { RootLayout } from '@/components/layout/RootLayout';
import { type Document, loadDocument } from '@/lib/documents';
import { waitForLeave } from '@/lib/page-transition';
import { PAGES } from '@/navigation';
import { DocumentPage } from '@/pages/DocumentPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';

async function leaveForDocument(slug: string, args: LoaderFunctionArgs): Promise<Document> {
  const [document] = await Promise.all([loadDocument(slug), waitForLeave(args)]);
  return document;
}

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    children: [
      { index: true, loader: waitForLeave, element: <HomePage /> },
      {
        element: <DocumentLayout />,
        children: PAGES.map((page) => ({
          path: page.slug,
          loader: (args) => leaveForDocument(page.slug, args),
          shouldRevalidate: () => false,
          element: <DocumentPage key={page.slug} page={page} />,
        })),
      },
      { path: '*', loader: waitForLeave, element: <NotFoundPage /> },
    ],
  },
];
