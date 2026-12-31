export function openDialog(dialog: HTMLDialogElement | null): void {
  const page = document.documentElement;
  if (getComputedStyle(page).overflowY !== 'hidden') {
    page.style.setProperty('--scrollbar', `${innerWidth - page.clientWidth}px`);
  }
  dialog?.showModal();
}
