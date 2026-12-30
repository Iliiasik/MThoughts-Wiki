import { type MouseEvent, useRef } from 'react';
import { SideNav } from '@/components/navigation/SideNav';
import { openDialog } from '@/lib/dialog';
import { ExternalLinks } from './ExternalLinks';

function closeOnChoice({ target, currentTarget }: MouseEvent<HTMLDialogElement>): void {
  if (target === currentTarget || (target as Element).closest('a')) currentTarget.close();
}

export function MobileMenu() {
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <div className="desktop:hidden">
      <button
        type="button"
        className="frame frame-button hover:frame-button-hover block cursor-pointer px-7 text-white"
        onClick={() => openDialog(drawer.current)}
      >
        Menu
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a dialog */}
      <dialog ref={drawer} className="drawer text-main" aria-label="Menu" onClick={closeOnChoice}>
        <ExternalLinks className="divider-b box-content h-(--header) justify-between px-(--gutter)" />
        <SideNav className="p-(--gutter)" />
      </dialog>
    </div>
  );
}
