import type { CSSProperties } from 'react';

const textures = import.meta.glob<string>('../../assets/game/**/*.png', { eager: true, import: 'default' });

interface TextureSize {
  width: number;
  height: number;
}

const sizes = import.meta.glob<TextureSize>('../../assets/game/{classic,tech,vanilla,magic}/*.png', {
  eager: true,
  import: 'default',
  query: { as: 'metadata:width;height' },
});

export function measureTexture(name: string): TextureSize | undefined {
  return sizes[`../../assets/game/${name}.png`];
}

export function findTexture(name: string): string {
  const src = textures[`../../assets/game/${name}.png`];
  if (!src) throw new Error(`There is no texture src/assets/game/${name}.png`);
  return src;
}

export function slice(name: string, borders = '2'): CSSProperties {
  return { borderImage: `url("${findTexture(name)}") ${borders} fill` };
}

export function texels(count: number): string {
  return `calc(var(--spacing) * ${count})`;
}

export function placeAt(left: number, top: number, width: number, height: number): CSSProperties {
  return { left: texels(left), top: texels(top), width: texels(width), height: texels(height) };
}

export function center(left: number, room: number, width: number): number {
  return left + Math.round((room - width) / 2);
}
