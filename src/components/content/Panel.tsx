import type { ReactNode } from 'react';

export function Panel({ children }: { children: ReactNode }) {
  return <div className="frame frame-window px-10 py-8">{children}</div>;
}
