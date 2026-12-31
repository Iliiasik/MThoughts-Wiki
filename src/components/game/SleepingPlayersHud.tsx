import clsx from 'clsx';
import { useTranslation } from '@/i18n/translation';
import { measureText } from '@/lib/pixel-font';
import { PixelLayer, PixelText } from './PixelText';
import { Texture } from './Texture';
import { center } from './textures';
import { hasShadow, INK, type Theme } from './themes';

const PLATE = { width: 78, height: 48 };
const COUNT = '2 / 5';

export function SleepingPlayersHud({ theme = 'classic' }: { theme?: Theme }) {
  const { sleeping } = useTranslation().locale.game;
  const lines = [
    { text: sleeping, y: 12 },
    { text: COUNT, y: 28 },
  ];
  return (
    <div className={clsx('relative mx-auto mb-12 h-48 w-78 [--spacing:var(--texel)]', INK[theme])} data-pagefind-ignore>
      <Texture name={`${theme}/sleeping_hud`} className="h-48 w-78" />
      <PixelLayer {...PLATE} label={`${sleeping} ${COUNT}`}>
        {lines.map(({ text, y }) => (
          <PixelText
            key={text}
            text={text}
            x={center(0, PLATE.width, measureText(text))}
            y={y}
            hasShadow={hasShadow(theme)}
          />
        ))}
      </PixelLayer>
    </div>
  );
}
