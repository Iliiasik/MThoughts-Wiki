import type { ReactNode } from 'react';
import { Sprite as Picture } from '@/components/ui/Sprite';

export function Sprites({ children }: { children: ReactNode }) {
  return <ul className="my-12 grid grid-cols-4 gap-y-12 tablet:gap-x-4">{children}</ul>;
}

export function Sprite({ name, label }: { name: string; label: string }) {
  return (
    <li className="grid content-start justify-items-center gap-6 text-center text-soft long-words">
      <Picture name={name} scale={2} />
      {label}
    </li>
  );
}
