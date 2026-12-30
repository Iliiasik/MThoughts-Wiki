import { type CSSProperties, useEffect } from 'react';
import { type Location, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { describePath } from '@/lib/head';
import { useLeaveTime } from '@/lib/page-transition';
import { CONTENT_ID } from '@/site';
import { AnchorScroll } from './AnchorScroll';
import { NightSky } from './NightSky';

function useHead(path: string): void {
  useEffect(() => {
    const { title, description } = describePath(path);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [path]);
}

function getScrollKey({ key, pathname, hash }: Location): string {
  return key === 'default' ? pathname + hash : key;
}

export function RootLayout() {
  const leaveTime = useLeaveTime();
  useHead(useLocation().pathname);
  return (
    <>
      <a
        className="fixed top-4 left-4 z-30 -translate-y-60 bg-white px-8 py-4 text-dim focus:translate-y-0"
        href={`#${CONTENT_ID}`}
      >
        Skip to content
      </a>
      <NightSky />
      <div data-leaving={leaveTime > 0 || undefined} style={{ '--leave-time': `${leaveTime}ms` } as CSSProperties}>
        <Outlet />
      </div>
      <ScrollRestoration getKey={getScrollKey} />
      <AnchorScroll />
    </>
  );
}
