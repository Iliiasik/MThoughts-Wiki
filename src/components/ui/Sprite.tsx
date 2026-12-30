import type { CSSProperties } from 'react';
import { findSprite } from '@/lib/images';

interface SpriteProps {
  name: string;
  scale?: number;
  alt?: string;
}

export function Sprite({ name, scale = 1, alt = '' }: SpriteProps) {
  const { src, width, height } = findSprite(name);
  const style: CSSProperties = { width: `calc(${width} * max(var(--dot), round(var(--px) * ${scale}, var(--dot))))` };
  return (
    <img
      className="pixelated block h-auto max-w-full"
      src={src}
      width={width}
      height={height}
      alt={alt}
      style={style}
    />
  );
}
