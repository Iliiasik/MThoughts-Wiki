import clsx from 'clsx';
import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from '@/i18n/translation';
import { useLeave } from '@/lib/disclosure';
import { SearchResults } from './SearchResults';
import { SearchSkeleton } from './SearchSkeleton';
import { useSearch } from './use-search';

const ARROW_STEPS: Record<string, number> = { ArrowDown: 1, ArrowUp: -1 };

interface SearchProps {
  className?: string;
  isCompact?: boolean;
}

export function Search({ className, isCompact = false }: SearchProps) {
  const text = useTranslation().locale.interface;
  const [query, setQuery] = useState('');
  const [isActive, setActive] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const search = useSearch(query.trim());
  const isOpen = isActive && search.status !== 'idle';
  const leave = useLeave<HTMLElement>(isActive, () => setActive(false));

  useEffect(() => {
    const typedEarly = input.current?.value;
    if (!typedEarly) return;
    setQuery(typedEarly);
    setActive(document.activeElement === input.current);
  }, []);

  const findLinks = (): HTMLAnchorElement[] => [...(results.current?.querySelectorAll('a') ?? [])];
  const hideKeyboard = (): void => input.current?.blur();

  function clear(): void {
    hideKeyboard();
    setQuery('');
    setActive(false);
  }

  function dismiss(event: KeyboardEvent): void {
    event.preventDefault();
    input.current?.focus();
    setActive(false);
  }

  function moveFocus(event: KeyboardEvent): void {
    event.preventDefault();
    const stops = [input.current, ...findLinks()];
    const next = stops.indexOf(document.activeElement as HTMLAnchorElement) + ARROW_STEPS[event.key];
    stops[Math.min(Math.max(next, 0), stops.length - 1)]?.focus();
  }

  function handleKey(event: KeyboardEvent): void {
    if (!isOpen) return;
    if (event.key === 'Enter' && event.target === input.current) findLinks()[0]?.click();
    if (event.key === 'Escape') dismiss(event);
    if (event.key in ARROW_STEPS) moveFocus(event);
  }

  return (
    <search className={clsx('relative', className)} onKeyDown={handleKey} {...leave}>
      <input
        ref={input}
        className="frame frame-field block w-full appearance-none px-4 text-white outline-none placeholder:text-soft"
        type="search"
        placeholder={text.search}
        aria-label={text.searchLabel}
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={({ target }) => {
          setQuery(target.value);
          setActive(true);
        }}
        onFocus={() => setActive(true)}
      />
      {isOpen && (
        <div
          ref={results}
          className={clsx(
            'frame frame-card absolute inset-x-0 top-[calc(100%+var(--px)*4)] z-1 grid grid-cols-1 overflow-y-auto overscroll-contain text-soft max-desktop:in-[header]:inset-x-10',
            isCompact ? 'max-h-200 gap-1 p-1' : 'max-h-[calc(100dvh-var(--header)-var(--px)*16)] gap-3 p-3',
          )}
          role="status"
          onTouchMove={hideKeyboard}
        >
          {search.status === 'loading' && <SearchSkeleton isCompact={isCompact} />}
          {search.status === 'found' && <SearchResults hits={search.hits} isCompact={isCompact} onSelect={clear} />}
          {search.status === 'failed' && <p className="px-4">{text.searchFailed}</p>}
        </div>
      )}
    </search>
  );
}
