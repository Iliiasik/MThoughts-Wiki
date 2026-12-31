import { type FocusEvent, type KeyboardEvent, type RefObject, useEffect, useRef, useState } from 'react';

interface LeaveHandlers<T extends HTMLElement> {
  ref: RefObject<T | null>;
  onBlur: (event: FocusEvent) => void;
}

export function useLeave<T extends HTMLElement>(isOpen: boolean, close: () => void): LeaveHandlers<T> {
  const ref = useRef<T>(null);
  const isInside = (target: EventTarget | null): boolean => Boolean(ref.current?.contains(target as Node | null));

  useEffect(() => {
    if (!isOpen) return;
    const closeOutside = ({ target }: PointerEvent): void => {
      if (!isInside(target)) close();
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  });

  return {
    ref,
    onBlur: ({ relatedTarget }) => {
      if (relatedTarget && !isInside(relatedTarget)) close();
    },
  };
}

interface Disclosure<T extends HTMLElement> {
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  container: LeaveHandlers<T> & { onKeyDown: (event: KeyboardEvent) => void };
}

export function useDisclosure<T extends HTMLElement = HTMLElement>(): Disclosure<T> {
  const [isOpen, setOpen] = useState(false);
  const close = (): void => setOpen(false);
  const leave = useLeave<T>(isOpen, close);

  function closeOnEscape(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !isOpen) return;
    event.preventDefault();
    close();
  }

  return { isOpen, toggle: () => setOpen(!isOpen), close, container: { ...leave, onKeyDown: closeOnEscape } };
}
