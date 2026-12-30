import { useEffect, useState } from 'react';
import type { Heading } from './documents';

const READING_LINE = 160;

function findCurrent(headings: Heading[]): string | undefined {
  return headings.findLast(({ id }) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    return top !== undefined && top < READING_LINE;
  })?.id;
}

export function useCurrentHeading(headings: Heading[]): string | undefined {
  const [current, setCurrent] = useState<string>();

  useEffect(() => {
    const update = () => setCurrent(findCurrent(headings));
    update();
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [headings]);

  return current;
}
