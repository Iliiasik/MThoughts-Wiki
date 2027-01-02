import clsx from 'clsx';
import type { ReactNode } from 'react';
import { NineSlice } from '@/components/game/drawing/NineSlice';
import { PixelLayer, PixelText } from '@/components/game/drawing/PixelText';
import { placeAt, texels } from '@/components/game/drawing/textures';
import { hasShadow, INK, type Theme } from '@/components/game/themes/themes';
import { useDisclosure } from '@/lib/disclosure';
import { fitText, measureText } from '@/lib/pixel-font';

const INFO_INSET = 20;
const CURSOR_OFFSET = 4;
const PADDING = 4;
const LINE = 10;
const LINE_WIDTH = 160;
const DESCRIPTION_OPACITY = 0.8;

function Tooltip({ theme, texts }: { theme: Theme; texts: string[] }) {
  const [title, ...descriptions] = texts.map((text) => fitText(text, LINE_WIDTH, Number.POSITIVE_INFINITY));
  const lines = [title, ...descriptions].flat();
  const edge = hasShadow(theme) ? 0 : 1;
  const width = Math.max(...lines.map(measureText)) - edge + PADDING * 2;
  const height = lines.length * LINE - 1 - edge + PADDING * 2;
  return (
    <span className={clsx('relative flex-none', INK[theme])} style={{ width: texels(width), height: texels(height) }}>
      <PixelLayer width={width} height={height}>
        <NineSlice name={`${theme}/tooltip`} width={width} height={height} />
        {lines.map((line, index) => (
          <PixelText
            key={line}
            text={line}
            x={PADDING}
            y={PADDING + index * LINE}
            opacity={index < title.length ? 1 : DESCRIPTION_OPACITY}
            hasShadow={hasShadow(theme)}
          />
        ))}
      </PixelLayer>
    </span>
  );
}

interface HoverAreaProps {
  theme: Theme;
  texts: string[];
  left: number;
  top: number;
  width: number;
  height: number;
  children: ReactNode;
}

export function HoverArea({ theme, texts, left, top, width, height, children }: HoverAreaProps) {
  const { isOpen, toggle, container } = useDisclosure<HTMLButtonElement>();
  return (
    <button
      type="button"
      className={clsx('group absolute cursor-help hover:z-1 focus-visible:z-1', isOpen && 'touch:z-1')}
      style={placeAt(left, top, width, height)}
      aria-label={texts.join('. ')}
      onClick={toggle}
      {...container}
    >
      {children}
      <span
        className={clsx(
          'pointer-events-none absolute bottom-1/2 mb-2 hidden w-260 group-hover:flex group-focus-visible:flex',
          isOpen && 'touch:flex',
        )}
        style={{ left: texels(-INFO_INSET - left) }}
      >
        <span style={{ flexBasis: texels(INFO_INSET + left + width / 2 + CURSOR_OFFSET) }} />
        <Tooltip theme={theme} texts={texts} />
      </span>
    </button>
  );
}
