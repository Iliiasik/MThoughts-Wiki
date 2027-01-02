import clsx from 'clsx';
import { NineSlice } from '@/components/game/drawing/NineSlice';
import { PixelLayer, PixelText } from '@/components/game/drawing/PixelText';
import { center, findTexture, texels } from '@/components/game/drawing/textures';
import { hasShadow, INK, PAPER, type Theme } from '@/components/game/themes/themes';
import config from '@/data/config-1.21.1.json';
import { type Locale, useTranslation } from '@/i18n/translation';
import { isEastAsian, measureText } from '@/lib/pixel-font';

const { weights, nightmareThreshold, sleepBlockThreshold } = config.comfort;
const TITLE_SCALE = 1.5;
const LEVELS = [1, 2, 3, 4, 5];
const LOW_LETTERS = 'gjpqyçşДФЦЩдруфцщ';
const PIP_SHIFTS = [0, 1, 1.5];
const PIP = 7;
const PIP_STEP = 9;
const PIPS_WIDTH = LEVELS.length * PIP_STEP - 2;
const INSET = 6;
const LINE = 9;
const ROW = 10;
const DIVIDER = 9;
const DIVIDER_OPACITY = 0.35;
const MISSING_INK = '45%';

type Category = keyof typeof weights;

const CATEGORIES = Object.keys(weights) as Category[];

type ComfortText = Locale['game']['comfort'];

function describeNight(comfort: number, { blocked, nightmare, calm }: ComfortText): string {
  if (comfort <= sleepBlockThreshold) return blocked;
  return comfort <= nightmareThreshold ? nightmare : calm;
}

function describeCategory(category: Category, { categories }: ComfortText): string {
  const weight = weights[category];
  return `${weight > 0 ? '+' : ''}${weight}  ${categories[category]}`;
}

function findPipShift(title: string, isShadowed: boolean): number {
  const isLow = [...title].some((letter) => isEastAsian(letter) || LOW_LETTERS.includes(letter));
  return PIP_SHIFTS[Number(isLow) + Number(isShadowed)];
}

interface ComfortTooltipProps {
  theme?: Theme;
  found: string;
}

export function ComfortTooltip({ theme = 'classic', found }: ComfortTooltipProps) {
  const text = useTranslation().locale.game.comfort;
  const { title } = text;
  const categoriesFound = found.split(' ') as Category[];
  const isShadowed = hasShadow(theme);
  const edge = isShadowed ? 0 : 1;
  const shadow = { hasShadow: isShadowed, shadowOffset: 1 };
  const missing = `color-mix(in srgb, currentColor ${MISSING_INK}, ${PAPER[theme]})`;
  const comfort = categoriesFound.reduce((sum, category) => sum + weights[category], 0);
  const categories = CATEGORIES.filter((category) => weights[category] > 0 || categoriesFound.includes(category));
  const night = describeNight(comfort, text);

  const names = categories.map((category) => describeCategory(category, text));
  const titleWidth = Math.ceil((measureText(title) + INSET + PIPS_WIDTH) * TITLE_SCALE);
  const content = Math.max(titleWidth, ...[night, ...names].map((name) => measureText(name) - edge));
  const rowsTop = INSET + LINE * TITLE_SCALE + DIVIDER;
  const rowsBottom = rowsTop + categories.length * ROW - 1;
  const nightTop = rowsBottom + DIVIDER;
  const width = content + INSET * 2;
  const height = Math.ceil(nightTop + LINE - edge + INSET);

  return (
    <div className="mb-12 flex justify-center" data-pagefind-ignore>
      <div
        className={clsx('tooltip-scale relative flex-none', INK[theme])}
        style={{ width: texels(width), height: texels(height) }}
      >
        <PixelLayer width={width} height={height} label={`${title} ${comfort}: ${night}`}>
          <NineSlice name={`${theme}/tooltip`} width={width} height={height} />
          <PixelText text={title} x={INSET} y={INSET} scale={TITLE_SCALE} {...shadow} />
          {LEVELS.map((level, index) => (
            <image
              key={level}
              className="pixelated"
              href={findTexture(`${theme}/${level <= comfort ? 'comfort_achieved' : 'comfort_locked'}`)}
              x={INSET + content - (PIPS_WIDTH - index * PIP_STEP) * TITLE_SCALE}
              y={INSET + findPipShift(title, isShadowed)}
              width={PIP * TITLE_SCALE}
              height={PIP * TITLE_SCALE}
            />
          ))}
          {[rowsTop, nightTop].map((top) => (
            <rect key={top} x={INSET} y={top - 5} width={content} height={1} fillOpacity={DIVIDER_OPACITY} />
          ))}
          {categories.map((category, row) => (
            <PixelText
              key={category}
              text={names[row]}
              x={INSET}
              y={rowsTop + row * ROW}
              color={categoriesFound.includes(category) ? undefined : missing}
              {...shadow}
            />
          ))}
          <PixelText text={night} x={center(INSET, content, measureText(night))} y={nightTop} {...shadow} />
        </PixelLayer>
      </div>
    </div>
  );
}
