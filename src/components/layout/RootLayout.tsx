import { type CSSProperties, useEffect } from 'react';
import { type Location, Outlet, ScrollRestoration, useLoaderData, useLocation } from 'react-router';
import { type Translation, TranslationContext } from '@/i18n/translation';
import { describePath } from '@/lib/head';
import { usePageTransition } from '@/lib/page-transition';
import { preloadPages } from '@/lib/preload';
import { CONTENT_ID } from '@/site';
import { AnchorScroll } from './AnchorScroll';

function useHead(path: string, { language, locale }: Translation): void {
  useEffect(() => {
    const { title, description } = describePath(path, locale);
    document.title = title;
    document.documentElement.lang = language.tag;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [path, language, locale]);
}

function getScrollKey({ key, pathname, hash }: Location): string {
  return key === 'default' ? pathname + hash : key;
}

export function RootLayout() {
  const translation = useLoaderData<Translation>();
  const { leaving, leaveTime, turn } = usePageTransition();
  const { language } = translation;
  useHead(useLocation().pathname, translation);

  useEffect(() => {
    void preloadPages(language);
  }, [language]);

  return (
    <TranslationContext value={translation}>
      <a
        className="fixed top-4 left-4 z-30 -translate-y-60 bg-white px-8 py-4 text-dim focus:translate-y-0"
        href={`#${CONTENT_ID}`}
      >
        {translation.locale.interface.skip}
      </a>
      <div className="pointer-events-none fixed inset-0 -z-1 bg-linear-to-b from-sky to-deep" />
      <div
        data-leaving={leaving}
        data-turn={turn || undefined}
        style={{ '--leave-time': `${leaveTime}ms`, '--turn': turn } as CSSProperties}
      >
        <Outlet />
      </div>
      <ScrollRestoration getKey={getScrollKey} />
      <AnchorScroll />
    </TranslationContext>
  );
}
