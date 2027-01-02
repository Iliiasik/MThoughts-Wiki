export interface Picture {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
}

export const PICTURE_SIZES = '(width >= 3400px) 1680px, (width >= 2200px) 1260px, (width >= 900px) 840px, 100vw';

const sprites = import.meta.glob<string>('../assets/pixel/*/*.png', { eager: true, import: 'default' });
const spriteSizes = import.meta.glob<{ width: number; height: number }>('../assets/pixel/*/*.png', {
  eager: true,
  import: 'default',
  query: { as: 'metadata:width;height' },
});
const banners = import.meta.glob<Picture>('../assets/banners/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
  query: { as: 'picture', format: 'webp', w: '840;1680;1920', withoutEnlargement: '', quality: '90' },
});
const shots = import.meta.glob<Picture>('../assets/shots/*.png', {
  eager: true,
  import: 'default',
  query: { as: 'picture', format: 'webp', w: '840;1320;1680;2560', withoutEnlargement: '', lossless: '' },
});

interface SpriteImage {
  src: string;
  width: number;
  height: number;
}

export function findSprite(name: string): SpriteImage {
  const path = `../assets/pixel/${name}.png`;
  const src = sprites[path];
  if (!src) throw new Error(`There is no sprite src/assets/pixel/${name}.png`);
  return { src, width: spriteSizes[path].width, height: spriteSizes[path].height };
}

export function findBanner(slug: string): Picture | undefined {
  const path = Object.keys(banners).find((candidate) => candidate.startsWith(`../assets/banners/${slug}.`));
  return path ? banners[path] : undefined;
}

export function findShot(name: string): Picture {
  const shot = shots[`../assets/shots/${name}.png`];
  if (!shot) throw new Error(`There is no screenshot src/assets/shots/${name}.png`);
  return shot;
}

function preloadPicture({ sources, img }: Picture): Promise<unknown> {
  const image = new Image();
  const settled = new Promise((resolve) => {
    image.onload = resolve;
    image.onerror = resolve;
  });
  image.fetchPriority = 'low';
  image.sizes = PICTURE_SIZES;
  [image.srcset] = Object.values(sources);
  image.src = img.src;
  return settled;
}

export async function preloadShots(): Promise<void> {
  for (const shot of Object.values(shots)) await preloadPicture(shot);
}
