import clsx from 'clsx';
import type { ReactNode } from 'react';
import { measureText, PixelLayer, PixelText } from './PixelText';
import { placeAt, slice, texels } from './textures';
import { hasShadow, INK, type Theme } from './themes';

const INFO_INSET = 20;
const CURSOR_OFFSET = 4;
const PADDING = 4;
const LINE = 10;
const DESCRIPTION_OPACITY = 0.8;

function Tooltip({ theme, lines }: { theme: Theme; lines: string[] }) {
  const edge = hasShadow(theme) ? 0 : 1;
  const width = Math.max(...lines.map(measureText)) - edge + PADDING * 2;
  const height = lines.length * LINE - 1 - edge + PADDING * 2;
  return (
    <span className={clsx('relative flex-none', INK[theme])} style={{ width: texels(width), height: texels(height) }}>
      <span className="frame absolute inset-0" style={slice(`${theme}/tooltip`)} />
      <PixelLayer width={width} height={height}>
        {lines.map((line, index) => (
          <PixelText
            key={line}
            text={line}
            x={PADDING}
            y={PADDING + index * LINE}
            opacity={index ? DESCRIPTION_OPACITY : 1}
            hasShadow={hasShadow(theme)}
          />
        ))}
      </PixelLayer>
    </span>
  );
}

interface HoverAreaProps {
  theme: Theme;
  lines: string[];
  left: number;
  top: number;
  width: number;
  height: number;
  children: ReactNode;
}

export function HoverArea({ theme, lines, left, top, width, height, children }: HoverAreaProps) {
  return (
    <button
      type="button"
      className="group absolute cursor-help hover:z-1 focus-visible:z-1"
      style={placeAt(left, top, width, height)}
      aria-label={lines.join(' ')}
    >
      {children}
      <span
        className="pointer-events-none absolute bottom-1/2 mb-2 hidden w-260 group-hover:flex group-focus-visible:flex"
        style={{ left: texels(-INFO_INSET - left) }}
      >
        <span style={{ flexBasis: texels(INFO_INSET + left + width / 2 + CURSOR_OFFSET) }} />
        <Tooltip theme={theme} lines={lines} />
      </span>
    </button>
  );
}
