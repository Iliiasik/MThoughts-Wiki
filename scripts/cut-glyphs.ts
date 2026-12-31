import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { create, type Font } from 'fontkit';
import type { Locale } from '@/i18n/translation';

const FONTS: Record<string, string> = {
  ja: '@fontsource/unifont/files/unifont-extra-400-normal.woff2',
  ko: '@fontsource/unifont/files/unifont-korean-400-normal.woff2',
  'zh-cn': '@fontsource/unifont/files/unifont-extra-400-normal.woff2',
};
const EAST_ASIAN = /[\u2e80-\uffff]/g;
const HANGUL = /[\uac00-\ud7a3]/;
const BASELINE = 7;
const UNITS_PER_TEXEL = 8;

export async function cutGlyphs(source: string): Promise<void> {
  for (const [language, file] of Object.entries(FONTS)) {
    const { game }: Locale = JSON.parse(await readFile(join(source, `i18n/locales/${language}.json`), 'utf8'));
    const characters = [...new Set(JSON.stringify(game).match(EAST_ASIAN))].sort();
    const font = create(await readFile(fileURLToPath(import.meta.resolve(file)))) as Font;
    const glyphs = characters.map((character) => [character, describeGlyph(font, character)]);
    await writeFile(join(source, `data/glyphs/${language}.json`), `${JSON.stringify(Object.fromEntries(glyphs))}\n`);
  }
}

function describeGlyph(font: Font, character: string): [advance: number, outline: string] {
  const isHangul = HANGUL.test(character);
  return [isHangul ? 8 : 9, traceGlyph(font, character, isHangul ? -0.5 : 0)];
}

function traceGlyph(font: Font, character: string, shift: number): string {
  let outline = '';
  let [left, top] = [0, 0];
  for (const { command, args } of font.glyphForCodePoint(character.codePointAt(0) ?? 0).path.commands) {
    if (command === 'closePath') outline += 'z';
    if (args.length === 0) continue;
    const [x, y] = [args[0] / UNITS_PER_TEXEL + shift, BASELINE - args[1] / UNITS_PER_TEXEL];
    if (command === 'moveTo') outline += `M${x} ${y}`;
    else outline += y === top ? `h${x - left}` : `v${y - top}`;
    [left, top] = [x, y];
  }
  return outline;
}
