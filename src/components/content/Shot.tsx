import { useRef } from 'react';
import { openDialog } from '@/lib/dialog';
import { findShot } from '@/lib/images';
import { Picture } from './Picture';

interface ShotProps {
  name: string;
  alt: string;
}

export function Shot({ name, alt }: ShotProps) {
  const viewer = useRef<HTMLDialogElement>(null);
  const picture = findShot(name);
  const { src, w, h } = picture.img;

  return (
    <figure className="my-16 first:mt-0">
      <button
        type="button"
        className="block w-full cursor-zoom-in border-[length:var(--px)] border-line hover:border-rule"
        aria-label={`${alt}, open in full size`}
        onClick={() => openDialog(viewer.current)}
      >
        <Picture picture={picture} alt={alt} />
      </button>
      {/* biome-ignore lint/a11y/useKeyWithClickEvents: Escape already closes a dialog */}
      <dialog ref={viewer} className="viewer" aria-label={alt} onClick={() => viewer.current?.close()}>
        <img className="max-h-dvh w-auto" src={src} width={w} height={h} alt={alt} loading="lazy" />
      </dialog>
    </figure>
  );
}
