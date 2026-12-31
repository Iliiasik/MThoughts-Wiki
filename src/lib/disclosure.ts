import { type FocusEvent, type KeyboardEvent, useState } from 'react';

interface Disclosure {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  container: {
    onBlur: (event: FocusEvent) => void;
    onKeyDown: (event: KeyboardEvent) => void;
  };
}

export function useDisclosure(): Disclosure {
  const [isOpen, setOpen] = useState(false);
  const close = (): void => setOpen(false);

  function closeOnLeave({ currentTarget, relatedTarget }: FocusEvent): void {
    if (!currentTarget.contains(relatedTarget)) close();
  }

  function closeOnEscape(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !isOpen) return;
    event.preventDefault();
    close();
  }

  return {
    isOpen,
    toggle: () => setOpen(!isOpen),
    close,
    container: { onBlur: closeOnLeave, onKeyDown: closeOnEscape },
  };
}
