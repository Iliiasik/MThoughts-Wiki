import type { CSSProperties } from 'react';

const textures = import.meta.glob<string>('../../assets/game/**/*.png', { eager: true, import: 'default' });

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
