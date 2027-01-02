import { NineSlice } from '@/components/game/drawing/NineSlice';
import { PixelLayer, PixelText } from '@/components/game/drawing/PixelText';
import { hasShadow, isBook, type Theme } from '@/components/game/themes/themes';
import { fitText, measureText } from '@/lib/pixel-font';
import { type CardDescription, formatNumber } from './cards';
import { useCountUp } from './use-count-up';

const INFO = { width: 220, height: 160 };
const PAGE = { left: 119, width: 94 };
const PLATE = { left: 6, width: 208 };
const PADDING = 5;
const HEADLINE_LINE = 10;
const HEADLINE_LINES = 2;
const DAY_PADDING = 4;
const ROW = 13;
const ROW_GAP = 6;
const DOT_STEP = 3;
const DOT_ROW = 6;
const DOT_OPACITY = 0.6;

function center(left: number, room: number, width: number): number {
  return left + (room - width) / 2;
}

function BookHeadline({ theme, text }: { theme: Theme; text: string }) {
  const lines = fitText(text, PAGE.width - PADDING * 2, HEADLINE_LINES);
  const width = Math.max(...lines.map(measureText));
  const box = Math.min(PAGE.width, width + PADDING * 2);
  const left = center(PAGE.left, PAGE.width, box);
  const line = Math.min(PAGE.width, width + 8);
  return (
    <PixelLayer {...INFO}>
      <NineSlice
        name={`${theme}/underline`}
        x={center(PAGE.left, PAGE.width, line)}
        y={55}
        width={line}
        height={1}
        sides={8}
        ends={0}
      />
      {lines.map((text, index) => (
        <PixelText
          key={text}
          text={text}
          x={center(left, box, measureText(text))}
          y={26 + (HEADLINE_LINES - lines.length + index) * HEADLINE_LINE}
        />
      ))}
    </PixelLayer>
  );
}

function PlateHeadline({ theme, text }: { theme: Theme; text: string }) {
  const [line] = fitText(text, PLATE.width - PADDING * 2);
  const width = measureText(line);
  const box = Math.min(PLATE.width, width + PADDING * 2);
  const left = center(PLATE.left, PLATE.width, box);
  return (
    <PixelLayer {...INFO}>
      <NineSlice name={`${theme}/badge`} x={left} y={6} width={box} height={14} />
      <PixelText text={line} x={center(left, box, width)} y={8.5} hasShadow />
    </PixelLayer>
  );
}

function Leader({ from, to, y }: { from: number; to: number; y: number }) {
  let dots = '';
  for (let x = from + 1; x <= to - 3; x += DOT_STEP) dots += `M${x} ${y + DOT_ROW}h1v1h-1z`;
  return <path d={dots} fillOpacity={DOT_OPACITY} />;
}

interface StatisticsProps {
  theme: Theme;
  statistics: CardDescription['statistics'];
  isSeen: boolean;
}

function Statistics({ theme, statistics, isSeen }: StatisticsProps) {
  const book = isBook(theme);
  const [left, right, top] = book ? [123, 209, 67] : [86, 204, 38];
  const counted = useCountUp(
    statistics.map(([, value]) => value),
    isSeen,
  );
  return statistics.map(([name, total], row) => {
    const y = top + row * ROW;
    const value = formatNumber(counted[row]);
    const room = Math.max(measureText(value), measureText(formatNumber(total)));
    const [label] = fitText(name, right - room - left - ROW_GAP);
    return (
      <g key={name}>
        <PixelText text={label} x={left} y={y} hasShadow={hasShadow(theme)} />
        {book && <Leader from={left + measureText(label)} to={right - room} y={y} />}
        <PixelText text={value} x={right - measureText(value)} y={y} hasShadow={hasShadow(theme)} />
      </g>
    );
  });
}

interface CardTextProps {
  theme: Theme;
  card: CardDescription;
  isSeen: boolean;
}

export function CardText({ theme, card, isSeen }: CardTextProps) {
  const book = isBook(theme);
  const { headline, statistics } = card;
  const [left, width, top] = book ? [PAGE.left, PAGE.width, 9] : [6, 64, 96.5];
  const [day] = fitText(card.day, width - DAY_PADDING * 2);
  const label = [headline, card.day, ...statistics.map(([name, value]) => `${name} ${formatNumber(value)}`)].join(', ');
  const Headline = book ? BookHeadline : PlateHeadline;
  return (
    <>
      <Headline theme={theme} text={headline} />
      <PixelLayer {...INFO} label={label}>
        <PixelText text={day} x={center(left, width, measureText(day))} y={top} hasShadow={hasShadow(theme)} />
        <Statistics key={card.head} theme={theme} statistics={statistics} isSeen={isSeen} />
      </PixelLayer>
    </>
  );
}
