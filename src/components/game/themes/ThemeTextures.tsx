import clsx from 'clsx';
import { InlineCode } from '@/components/content/Prose';
import { findTexture, measureTexture, texels } from '@/components/game/drawing/textures';
import { useTranslation } from '@/i18n/translation';
import type { Theme } from './themes';

const LARGE_WIDTH = 100;
const SMALL_WIDTH = 32;
const SMALL_SCALE = 2;

function ThemeTexture({ theme, name, purpose }: { theme: Theme; name: string; purpose: string }) {
  const size = measureTexture(`${theme}/${name}`);
  if (!size) return null;
  const { width, height } = size;
  const scale = width > SMALL_WIDTH ? 1 : SMALL_SCALE;
  return (
    <figure
      className={clsx(
        'grid grid-rows-[1fr_auto] justify-items-center gap-5',
        width > LARGE_WIDTH ? 'w-full' : 'w-1/2 tablet:w-1/3',
      )}
    >
      <img
        className="summary-scale pixelated h-auto self-center"
        src={findTexture(`${theme}/${name}`)}
        width={width}
        height={height}
        alt=""
        loading="lazy"
        style={{ width: texels(width * scale) }}
      />
      <figcaption className="text-center text-soft">
        <InlineCode>{name}</InlineCode> <p>{purpose}</p>
      </figcaption>
    </figure>
  );
}

export function ThemeTextures({ theme }: { theme: Theme }) {
  const { textures } = useTranslation().locale.game;
  return (
    <div className="@container">
      <div className="flex flex-wrap justify-center gap-y-16">
        {Object.entries(textures).map(([name, purpose]) => (
          <ThemeTexture key={name} theme={theme} name={name} purpose={purpose} />
        ))}
      </div>
    </div>
  );
}
