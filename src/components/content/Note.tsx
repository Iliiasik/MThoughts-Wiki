import clsx from 'clsx';
import type { ReactNode } from 'react';
import { useTranslation } from '@/i18n/translation';

interface NoteProps {
  type?: 'note' | 'warning';
  title?: string;
  children: ReactNode;
}

export function Note({ type = 'note', title, children }: NoteProps) {
  const text = useTranslation().locale.interface;
  return (
    <aside className="frame frame-card my-16 px-10 py-8">
      <p
        className={clsx(
          "mb-3 flex items-center gap-6 text-white before:h-10 before:w-4 before:content-['']",
          type === 'warning' ? 'before:bg-amber' : 'before:bg-blue',
        )}
      >
        {title ?? text[type]}
      </p>
      {children}
    </aside>
  );
}
