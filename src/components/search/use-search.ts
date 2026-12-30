import { useEffect, useState } from 'react';
import { findHits, type Hit } from '@/lib/pagefind';

type SearchState = { status: 'idle' } | { status: 'failed' } | { status: 'found'; hits: Hit[] };

const IDLE: SearchState = { status: 'idle' };

export function useSearch(query: string): SearchState {
  const [state, setState] = useState<SearchState>(IDLE);

  useEffect(() => {
    if (!query) return;
    let isCurrent = true;
    const show = (next: SearchState): void => {
      if (isCurrent) setState(next);
    };
    findHits(query).then(
      (hits) => hits && show({ status: 'found', hits }),
      () => show({ status: 'failed' }),
    );
    return () => {
      isCurrent = false;
    };
  }, [query]);

  return query ? state : IDLE;
}
