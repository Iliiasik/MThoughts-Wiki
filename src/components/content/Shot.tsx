import { type CSSProperties, useRef } from 'react';
import { useTranslation } from '@/i18n/translation';
import { closeDialog, closeOnCancel, openDialog } from '@/lib/dialog';
import { findShot } from '@/lib/images';
import { Picture } from './Picture';

interface ShotProps {
  name: string;
  alt: string;
}

export function Shot({ name, alt }: ShotProps) {
  const { openImage } = useTranslation().locale.interface;
  const viewer = useRef<HTMLDialogElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const picture = findShot(name);
  const { src, w, h } = picture.img;

  function load(): void {
    if (image.current) image.current.loading = 'eager';
  }

  return (
    <figure className="my-16 first:mt-0">
      <button
        type="button"
        className="block w-full cursor-zoom-in border-[length:var(--px)] border-line hover:border-rule"
        aria-label={`${alt}, ${openImage}`}
        onPointerEnter={load}
        onClick={({ currentTarget }) => {
          const preview = currentTarget.querySelector('img')?.currentSrc;
          image.current?.style.setProperty('background-image', `url("${preview}")`);
          load();
          openDialog(viewer.current);
        }}
      >
        <Picture picture={picture} alt={alt} />
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a dialog */}
      <dialog
        ref={viewer}
        className="sheet viewer"
        style={{ '--image-width': w, '--image-height': h } as CSSProperties}
        aria-label={alt}
        onClick={({ currentTarget }) => closeDialog(currentTarget)}
        onCancel={closeOnCancel}
      >
        <img
          ref={image}
          className="h-full w-full bg-[length:100%_100%] [image-rendering:auto]"
          src={src}
          width={w}
          height={h}
          alt={alt}
          loading="lazy"
          decoding="async"
          draggable={false}
        />
      </dialog>
    </figure>
  );
}
