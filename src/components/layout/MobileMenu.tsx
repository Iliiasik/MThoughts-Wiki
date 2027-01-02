import { type MouseEvent, useRef } from 'react';
import { LanguageMenu } from '@/components/navigation/LanguageMenu';
import { SideNav } from '@/components/navigation/SideNav';
import { useTranslation } from '@/i18n/translation';
import { closeDialog, closeOnCancel, openDialog } from '@/lib/dialog';
import { ExternalLinks } from './ExternalLinks';

function closeOutside({ target, currentTarget }: MouseEvent<HTMLDialogElement>): void {
  if (target === currentTarget) void closeDialog(currentTarget);
}

export function MobileMenu() {
  const { menu } = useTranslation().locale.interface;
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <div className="desktop:hidden">
      <button
        type="button"
        className="frame frame-button block cursor-pointer px-7 text-white"
        onClick={() => openDialog(drawer.current)}
      >
        {menu}
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a dialog */}
      <dialog
        ref={drawer}
        className="sheet drawer text-main"
        aria-label={menu}
        onClick={closeOutside}
        onCancel={closeOnCancel}
      >
        <ExternalLinks className="divider-b gap-12 h-(--header) px-(--gutter)" />
        <LanguageMenu className="mx-(--gutter) mt-(--gutter)" />
        <SideNav className="p-(--gutter)" />
      </dialog>
    </div>
  );
}
