import { useEffect } from 'react';
import { type LoaderFunctionArgs, useLocation, useNavigation } from 'react-router';

const HOME_LEAVE_MS = 450;
const PAGE_LEAVE_MS = 220;

let shownPath: string | undefined;

function removeBase(path: string): string {
  return path.replace(import.meta.env.BASE_URL, '/');
}

function getLeaveTime(from: string, to: string): number {
  if (from === to || (from !== '/' && to !== '/')) return 0;
  return from === '/' ? HOME_LEAVE_MS : PAGE_LEAVE_MS;
}

export function waitForLeave({ request }: LoaderFunctionArgs): Promise<void> {
  if (!shownPath || matchMedia('(prefers-reduced-motion: reduce)').matches) return Promise.resolve();
  const time = getLeaveTime(shownPath, removeBase(new URL(request.url).pathname));
  return new Promise((resolve) => setTimeout(resolve, time));
}

export function useTargetPath(): string {
  const { pathname } = useLocation();
  const { location } = useNavigation();
  return location ? removeBase(location.pathname) : pathname;
}

export function useLeaveTime(): number {
  const { pathname } = useLocation();
  const target = useTargetPath();

  useEffect(() => {
    shownPath = pathname;
  }, [pathname]);

  return getLeaveTime(pathname, target);
}
