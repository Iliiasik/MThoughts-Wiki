import type { ReactNode } from 'react';
import glyphs from '@/data/glyphs.json';
import { texels } from './textures';

const SHADOW_SHARE = '24.7%';

type Glyph = [width: number, outline: string];

function findGlyph(character: string): Glyph {
  const glyph = (glyphs as unknown as Record<string, Glyph>)[character];
  if (!glyph) throw new Error(`src/data/glyphs.json has no glyph for "${character}"`);
  return glyph;
}

export function measureText(text: string): number {
  return [...text].reduce((width, character) => width + findGlyph(character)[0], 0);
}

function traceText(text: string): string {
  let left = 0;
  let outline = '';
  for (const character of text) {
    const [width, shape] = findGlyph(character);
    const offset = left;
    outline += shape.replace(/M(\d+)/g, (_, x) => `M${Number(x) + offset}`);
    left += width;
  }
  return outline;
}

interface PixelTextProps {
  text: string;
  x: number;
  y: number;
  scale?: number;
  color?: string;
  opacity?: number;
  hasShadow?: boolean;
}

export function PixelText({
  text,
  x,
  y,
  scale = 1,
  color = 'currentColor',
  opacity,
  hasShadow = false,
}: PixelTextProps) {
  const outline = traceText(text);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fillOpacity={opacity}>
      {hasShadow && (
        <path d={outline} fill={`color-mix(in srgb, ${color} ${SHADOW_SHARE}, black)`} transform="translate(1 1)" />
      )}
      <path d={outline} fill={color} />
    </g>
  );
}

interface PixelLayerProps {
  width: number;
  height: number;
  label?: string;
  children: ReactNode;
}

export function PixelLayer({ width, height, label, children }: PixelLayerProps) {
  return (
    <svg
      className="pointer-events-none absolute top-0 left-0 overflow-visible fill-current"
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: texels(width), height: texels(height) }}
      shapeRendering="crispEdges"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={!label}
    >
      {children}
    </svg>
  );
}
