import clsx from 'clsx';
import { type FocusEvent, type KeyboardEvent, useState } from 'react';
import { Sprite } from '@/components/ui/Sprite';
import type { Heading } from '@/lib/documents';
import { ContentsList } from './ContentsList';

interface ContentsMenuProps {
  headings: Heading[];
  current?: string;
}

export function ContentsMenu({ headings, current }: ContentsMenuProps) {
  const [isOpen, setOpen] = useState(false);
  const section = headings.find(({ id }) => id === current)?.text ?? 'On this page';

  function closeOnLeave({ currentTarget, relatedTarget }: FocusEvent): void {
    if (!currentTarget.contains(relatedTarget)) setOpen(false);
  }

  function closeOnEscape({ key }: KeyboardEvent): void {
    if (key === 'Escape') setOpen(false);
  }

  return (
    <nav
      className="sticky top-(--header) z-5 -mx-10 mb-12 bg-sky px-10 pt-4 desktop:hidden"
      aria-label="On this page"
      data-pagefind-ignore
      onBlur={closeOnLeave}
      onKeyDown={closeOnEscape}
    >
      <button
        type="button"
        className="frame frame-button hover:frame-button-hover aria-expanded:frame-button-hover flex w-full cursor-pointer items-center justify-between gap-6 px-4 py-1 text-left"
        aria-expanded={isOpen}
        onClick={() => setOpen(!isOpen)}
      >
        <span className="truncate">{section}</span>
        <span className={clsx('flex-none transition-transform', isOpen && '-scale-y-100')}>
          <Sprite name="drop" scale={2} />
        </span>
      </button>
      {isOpen && (
        <div className="frame frame-button absolute inset-x-10 top-full max-h-[60dvh] overflow-y-auto">
          <ContentsList
            headings={headings}
            current={current}
            rowClassName="px-4 has-aria-[current=true]:bg-white/8 hover:bg-white/18"
            onSelect={() => setOpen(false)}
          />
        </div>
      )}
    </nav>
  );
}
