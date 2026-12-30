import clsx from 'clsx';
import config from '@/data/config-1.21.1.json';
import { measureText, PixelLayer, PixelText } from './PixelText';
import { center, findTexture, slice, texels } from './textures';
import { hasShadow, INK, PAPER, type Theme } from './themes';

const { weights, nightmareThreshold, sleepBlockThreshold } = config.comfort;
const TITLE = 'Comfort';
const TITLE_SCALE = 1.5;
const LEVELS = [1, 2, 3, 4, 5];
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

const NAMES: Record<Category, string> = {
  lighting: 'Lighting',
  carpet: 'Carpets',
  furniture: 'Furniture',
  decoration: 'Decoration',
  structure: 'Walls and roof',
  macabre: 'Macabre decor',
  hostile: 'Hostile blocks',
  dark: 'Dark stone',
};
const CATEGORIES = Object.keys(NAMES) as Category[];

function describeNight(comfort: number): string {
  if (comfort <= sleepBlockThreshold) return 'Too uncomfortable to sleep';
  return comfort <= nightmareThreshold ? 'Nightmares here' : 'Calm sleep';
}

function describeCategory(category: Category): string {
  const weight = weights[category];
  return `${weight > 0 ? '+' : ''}${weight}  ${NAMES[category]}`;
}

interface ComfortTooltipProps {
  theme?: Theme;
  found: string;
}

export function ComfortTooltip({ theme = 'classic', found }: ComfortTooltipProps) {
  const categoriesFound = found.split(' ') as Category[];
  const isShadowed = hasShadow(theme);
  const edge = isShadowed ? 0 : 1;
  const missing = `color-mix(in srgb, currentColor ${MISSING_INK}, ${PAPER[theme]})`;
  const comfort = categoriesFound.reduce((sum, category) => sum + weights[category], 0);
  const categories = CATEGORIES.filter((category) => weights[category] > 0 || categoriesFound.includes(category));
  const night = describeNight(comfort);

  const texts = [night, ...categories.map(describeCategory)];
  const titleWidth = Math.ceil((measureText(TITLE) + INSET + PIPS_WIDTH) * TITLE_SCALE);
  const content = Math.max(titleWidth, ...texts.map((text) => measureText(text) - edge));
  const rowsTop = INSET + LINE * TITLE_SCALE + DIVIDER;
  const rowsBottom = rowsTop + categories.length * ROW - 1;
  const nightTop = rowsBottom + DIVIDER;
  const width = content + INSET * 2;
  const height = Math.ceil(nightTop + LINE - edge + INSET);

  return (
    <div
      className={clsx('tooltip-scale relative mx-auto mb-12', INK[theme])}
      style={{ width: texels(width), height: texels(height) }}
      data-pagefind-ignore
    >
      <span className="frame absolute inset-0" style={slice(`${theme}/tooltip`)} />
      <PixelLayer width={width} height={height} label={`Comfort ${comfort}: ${night}`}>
        <PixelText text={TITLE} x={INSET} y={INSET} scale={TITLE_SCALE} hasShadow={isShadowed} />
        {LEVELS.map((level, index) => (
          <image
            key={level}
            className="pixelated"
            href={findTexture(`${theme}/${level <= comfort ? 'comfort_achieved' : 'comfort_locked'}`)}
            x={INSET + content - (PIPS_WIDTH - index * PIP_STEP) * TITLE_SCALE}
            y={INSET + 1 - edge}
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
            text={describeCategory(category)}
            x={INSET}
            y={rowsTop + row * ROW}
            color={categoriesFound.includes(category) ? undefined : missing}
            hasShadow={isShadowed}
          />
        ))}
        <PixelText text={night} x={center(INSET, content, measureText(night))} y={nightTop} hasShadow={isShadowed} />
      </PixelLayer>
    </div>
  );
}
