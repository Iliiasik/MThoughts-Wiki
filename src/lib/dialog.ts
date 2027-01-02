import type { SyntheticEvent } from 'react';

export function openDialog(dialog: HTMLDialogElement | null): void {
  if (!dialog) return;
  const page = document.documentElement;
  page.style.setProperty('--scrollbar', `${innerWidth - page.clientWidth}px`);
  dialog.autofocus = true;
  dialog.showModal();
}

export async function closeDialog(dialog: HTMLDialogElement): Promise<void> {
  if ('closing' in dialog.dataset) return;
  dialog.dataset.closing = '';
  const animations = dialog.getAnimations({ subtree: true });
  await Promise.allSettled(animations.map(({ finished }) => finished));
  delete dialog.dataset.closing;
  dialog.close();
}

export function closeOnCancel(event: SyntheticEvent<HTMLDialogElement>): void {
  event.preventDefault();
  void closeDialog(event.currentTarget);
}
