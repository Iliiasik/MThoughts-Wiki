import { useEffect, useState } from 'react';
import { findHits, type Hit } from '@/lib/pagefind';

type SearchState = { status: 'idle' | 'loading' | 'failed' } | { status: 'found'; hits: Hit[] };

const IDLE: SearchState = { status: 'idle' };
const LOADING: SearchState = { status: 'loading' };

export function useSearch(query: string): SearchState {
  const [state, setState] = useState<SearchState>(LOADING);

  useEffect(() => {
    if (!query) {
      setState(LOADING);
      return;
    }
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
