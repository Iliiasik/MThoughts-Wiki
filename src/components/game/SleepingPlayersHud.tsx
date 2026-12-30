import clsx from 'clsx';
import { measureText, PixelLayer, PixelText } from './PixelText';
import { Texture } from './Texture';
import { center } from './textures';
import { hasShadow, INK, type Theme } from './themes';

const PLATE = { width: 78, height: 48 };
const TITLE = 'Sleeping';
const COUNT = '2 / 5';
const LINES = [
  { text: TITLE, y: 12 },
  { text: COUNT, y: 28 },
];

export function SleepingPlayersHud({ theme = 'classic' }: { theme?: Theme }) {
  return (
    <div className={clsx('relative mx-auto mb-12 h-48 w-78 [--spacing:var(--texel)]', INK[theme])} data-pagefind-ignore>
      <Texture name={`${theme}/sleeping_hud`} className="h-48 w-78" />
      <PixelLayer {...PLATE} label={`${TITLE} ${COUNT}`}>
        {LINES.map(({ text, y }) => (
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
