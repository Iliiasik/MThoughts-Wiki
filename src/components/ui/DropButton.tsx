import clsx from 'clsx';
import type { ComponentProps } from 'react';
import { Sprite } from './Sprite';

interface DropButtonProps extends ComponentProps<'button'> {
  isOpen: boolean;
}

export function DropButton({ isOpen, className, children, ...props }: DropButtonProps) {
  return (
    <button
      type="button"
      className={clsx(
        'frame frame-button flex w-full cursor-pointer items-center justify-between gap-6 px-4 text-left',
        className,
      )}
      aria-expanded={isOpen}
      {...props}
    >
      <span className="truncate">{children}</span>
      <span
        className={clsx('flex-none duration-250 ease-out motion-safe:transition-[scale]', isOpen && '-scale-y-100')}
      >
        <Sprite name="icons/arrow" scale={2} />
      </span>
    </button>
  );
}
