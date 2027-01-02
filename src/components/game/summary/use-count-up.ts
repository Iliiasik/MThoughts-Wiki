import { useEffect, useState, useSyncExternalStore } from 'react';

const BASE_MS = 500;
const MS_PER_DECADE = 200;
const MAX_MS = 2000;

function findDuration(value: number): number {
  return Math.min(MAX_MS, BASE_MS + MS_PER_DECADE * Math.log10(Math.max(1, value)));
}

function count(value: number, elapsed: number): number {
  const progress = Math.min(1, elapsed / findDuration(value));
  return Math.round(value * progress * (2 - progress));
}

function watchMotion(notify: () => void): () => void {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  reduced.addEventListener('change', notify);
  return () => reduced.removeEventListener('change', notify);
}

const allowsMotion = (): boolean => !matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useCountUp(values: number[], isStarted: boolean): number[] {
  const isAnimated = useSyncExternalStore(watchMotion, allowsMotion, () => false);
  const [elapsed, setElapsed] = useState(0);
  const duration = Math.max(...values.map(findDuration));

  useEffect(() => {
    if (!isAnimated || !isStarted) return;
    const start = performance.now();
    let frame = requestAnimationFrame(function advance(now) {
      setElapsed(now - start);
      if (now - start < duration) frame = requestAnimationFrame(advance);
    });
    return () => cancelAnimationFrame(frame);
  }, [isAnimated, isStarted, duration]);

  return isAnimated ? values.map((value) => count(value, elapsed)) : values;
}
