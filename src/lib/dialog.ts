export function openDialog(dialog: HTMLDialogElement | null): void {
  const page = document.documentElement;
  page.style.setProperty('--scrollbar', `${innerWidth - page.clientWidth}px`);
  dialog?.showModal();
}
