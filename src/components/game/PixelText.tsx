import type { ReactNode } from 'react';
import { isEastAsian, traceText } from '@/lib/pixel-font';
import { texels } from './textures';

const SHADOW_SHARE = '24.7%';

interface PixelTextProps {
  text: string;
  x: number;
  y: number;
  scale?: number;
  color?: string;
  opacity?: number;
  hasShadow?: boolean;
  shadowOffset?: number;
}

export function PixelText({
  text,
  x,
  y,
  scale = 1,
  color = 'currentColor',
  opacity,
  hasShadow = false,
  shadowOffset,
}: PixelTextProps) {
  const findShadowOffset = (character: string): number => shadowOffset ?? (isEastAsian(character) ? 0.5 : 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fillOpacity={opacity}>
      {hasShadow && (
        <path d={traceText(text, findShadowOffset)} fill={`color-mix(in srgb, ${color} ${SHADOW_SHARE}, black)`} />
      )}
      <path d={traceText(text)} fill={color} />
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
