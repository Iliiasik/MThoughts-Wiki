import '@/styles/index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { readLanguage } from '@/i18n/languages';
import { removeBase } from '@/lib/page-transition';
import { routes } from './routes';

type Router = ReturnType<typeof createBrowserRouter>;

function waitForFirstPage(router: Router): Promise<void> {
  if (router.state.initialized) return Promise.resolve();
  return new Promise((resolve) => {
    const unsubscribe = router.subscribe(({ initialized }) => {
      if (!initialized) return;
      unsubscribe();
      resolve();
    });
  });
}

const container = document.getElementById('root') as HTMLElement;
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL });
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

await waitForFirstPage(router);
const { tag } = readLanguage(removeBase(location.pathname));
if (container.firstElementChild && document.documentElement.lang === tag) hydrateRoot(container, app);
else createRoot(container).render(app);
