import { useEffect, useState } from 'react';
import { type LoaderFunctionArgs, useLocation, useNavigation } from 'react-router';
import { removeLanguage } from '@/i18n/languages';
import { findPage, PAGES } from '@/navigation';

const HOME_LEAVE_MS = 450;
const PAGE_LEAVE_MS = 220;
const TURN_MS = 400;

let shownPath: string | undefined;

export function removeBase(path: string): string {
  return path.replace(import.meta.env.BASE_URL, '/');
}

function isHome(path: string): boolean {
  return removeLanguage(path) === '/';
}

function findTurn(from: string, to: string): number {
  const [left, right] = [from, to].map((path) => findPage(removeLanguage(path)));
  return left && right ? Math.sign(PAGES.indexOf(right) - PAGES.indexOf(left)) : 0;
}

function getLeaveTime(from: string, to: string): number {
  if (isHome(from) !== isHome(to)) return isHome(from) ? HOME_LEAVE_MS : PAGE_LEAVE_MS;
  return findTurn(from, to) === 0 ? 0 : TURN_MS;
}

function isLeavingAnimation({ effect }: Animation): boolean {
  return Boolean((effect as KeyframeEffect).target?.closest('[data-leaving]'));
}

export async function waitForLeave({ request }: LoaderFunctionArgs): Promise<void> {
  if (!shownPath || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const time = getLeaveTime(shownPath, removeBase(new URL(request.url).pathname));
  if (time === 0) return;
  await new Promise((resolve) => setTimeout(resolve, time));
  const animations = document.getAnimations().filter(isLeavingAnimation);
  await Promise.allSettled(animations.map(({ finished }) => finished));
}

export function useTargetPath(): string {
  const { pathname } = useLocation();
  const { location } = useNavigation();
  return location ? removeBase(location.pathname) : pathname;
}

interface PageTransition {
  leaving?: 'home' | 'page';
  leaveTime: number;
  turn: number;
}

export function usePageTransition(): PageTransition {
  const { pathname } = useLocation();
  const target = useTargetPath();
  const leaveTime = getLeaveTime(pathname, target);
  const isLeaving = leaveTime > 0;
  const [shown, setShown] = useState({ pathname, isLeaving, turn: 0 });

  if (shown.pathname !== pathname) setShown({ pathname, isLeaving, turn: findTurn(shown.pathname, pathname) });
  else if (shown.isLeaving !== isLeaving) setShown({ pathname, isLeaving, turn: findTurn(pathname, target) });

  useEffect(() => {
    shownPath = pathname;
  }, [pathname]);

  const leaving = isHome(pathname) === isHome(target) ? 'page' : 'home';
  return { leaving: isLeaving ? leaving : undefined, leaveTime, turn: shown.turn };
}
