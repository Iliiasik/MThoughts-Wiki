import clsx from 'clsx';
import type { ReactNode } from 'react';

interface NoteProps {
  type?: 'note' | 'warning';
  title?: string;
  children: ReactNode;
}

export function Note({ type = 'note', title = type === 'warning' ? 'Warning' : 'Note', children }: NoteProps) {
  return (
    <aside className="frame frame-window my-16 px-10 py-8">
      <p
        className={clsx(
          "mb-3 flex items-center gap-6 text-white before:h-10 before:w-4 before:content-['']",
          type === 'warning' ? 'before:bg-amber' : 'before:bg-blue',
        )}
      >
        {title}
      </p>
      {children}
    </aside>
  );
}
