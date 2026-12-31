import type { ReactNode } from 'react';

export function Panel({ children }: { children: ReactNode }) {
  return <div className="frame frame-card px-10 py-8">{children}</div>;
}
