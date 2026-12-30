import type { Picture as PictureData } from '@/lib/images';

const SIZES = '(width >= 3400px) 1680px, (width >= 2200px) 1260px, (width >= 900px) 840px, 100vw';
const SMALL_WIDTH = 840;

export function Picture({ picture, alt }: { picture: PictureData; alt: string }) {
  const { src, w, h } = picture.img;
  if (w < SMALL_WIDTH) {
    return (
      <img
        className="pixelated mx-auto h-auto max-w-full"
        src={src}
        width={w}
        height={h}
        alt={alt}
        loading="lazy"
        style={{ width: `calc(var(--px) * ${w})` }}
      />
    );
  }
  return (
    <img
      className="h-auto w-full"
      src={src}
      srcSet={Object.values(picture.sources)[0]}
      sizes={SIZES}
      width={w}
      height={h}
      alt={alt}
      loading="lazy"
    />
  );
}
