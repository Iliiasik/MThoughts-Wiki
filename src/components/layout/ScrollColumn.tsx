import clsx from 'clsx';
import { type ReactNode, useEffect, useRef, useState } from 'react';

interface ScrollColumnProps {
  className?: string;
  children: ReactNode;
}

export function ScrollColumn({ className, children }: ScrollColumnProps) {
  const column = useRef<HTMLDivElement>(null);
  const [isScrollable, setScrollable] = useState(false);

  useEffect(() => {
    const element = column.current;
    if (!element) return;
    const observer = new ResizeObserver(() => setScrollable(element.scrollHeight > element.clientHeight));
    for (const target of [element, ...element.children]) observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={column}
      className={clsx(
        'sticky top-[calc(var(--header)+var(--gutter))] my-(--gutter) max-h-[calc(100dvh-var(--header)-var(--gutter)*2)] self-start overflow-y-auto max-desktop:hidden',
        isScrollable && 'overscroll-contain',
        className,
      )}
    >
      {children}
    </div>
  );
}
