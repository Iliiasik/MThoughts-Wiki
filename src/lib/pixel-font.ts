import letters from '@/data/glyphs/letters.json';

type Glyph = [advance: number, outline: string];
type Glyphs = Record<string, Glyph>;

const ELLIPSIS = '...';
const FIRST_EAST_ASIAN = '\u2e80';
const START = /M([-\d.]+) ([-\d.]+)/g;

const sets = import.meta.glob<Glyphs>(['../data/glyphs/*.json', '!../data/glyphs/letters.json'], { import: 'default' });
const glyphs = new Map(Object.entries(letters as unknown as Glyphs));

export async function loadGlyphs(language: string): Promise<void> {
  const set = await sets[`../data/glyphs/${language}.json`]?.();
  for (const [character, glyph] of Object.entries(set ?? {})) glyphs.set(character, glyph);
}

export function isEastAsian(character: string): boolean {
  return character >= FIRST_EAST_ASIAN;
}

function findGlyph(character: string): Glyph {
  const glyph = glyphs.get(character);
  if (!glyph) throw new Error(`src/data/glyphs has no "${character}". The build adds missing East Asian characters`);
  return glyph;
}

export function measureText(text: string): number {
  return [...text].reduce((width, character) => width + findGlyph(character)[0], 0);
}

export function traceText(text: string, findShift: (character: string) => number = () => 0): string {
  let left = 0;
  let outline = '';
  for (const character of text) {
    const [advance, shape] = findGlyph(character);
    const shift = findShift(character);
    const offset = left + shift;
    outline += shape.replace(START, (_, x, y) => `M${Number(x) + offset} ${Number(y) + shift}`);
    left += advance;
  }
  return outline;
}

function findBreak(text: string, width: number): number {
  let space = -1;
  let used = 0;
  for (let index = 0; index < text.length; index++) {
    if (text[index] === ' ') space = index;
    used += measureText(text[index]);
    if (used > width && index > 0) return space === -1 ? index : space;
  }
  return text.length;
}

function truncateText(text: string, width: number): string {
  if (measureText(text) <= width) return text;
  let end = text.length;
  while (end > 0 && measureText(text.slice(0, end) + ELLIPSIS) > width) end--;
  return text.slice(0, end) + ELLIPSIS;
}

export function fitText(text: string, width: number, maxLines = 1): string[] {
  const lines: string[] = [];
  let rest = text;
  while (lines.length < maxLines - 1 && measureText(rest) > width) {
    const end = findBreak(rest, width);
    lines.push(rest.slice(0, end));
    rest = rest.slice(end).trimStart();
  }
  return [...lines, truncateText(rest, width)];
}
