import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import subsetFont from 'subset-font';

const WEIGHTS = [400, 700];
const SOURCES: Record<string, string> = {
  ja: '@fontsource/line-seed-jp/files/line-seed-jp-japanese',
  ko: '@fontsource/line-seed-sans-kr/files/line-seed-sans-kr-korean',
  'zh-cn': '@fontsource/noto-sans-sc/files/noto-sans-sc-chinese-simplified',
};

export async function cutFonts(source: string): Promise<void> {
  for (const [language, font] of Object.entries(SOURCES)) {
    const text = await readTexts(source, language);
    for (const weight of WEIGHTS) {
      const original = await readFile(fileURLToPath(import.meta.resolve(`${font}-${weight}-normal.woff2`)));
      const cut = await subsetFont(original, text, { targetFormat: 'woff2' });
      await writeFile(join(source, `assets/fonts/${language}-${weight}.woff2`), cut);
    }
  }
}

async function readTexts(source: string, language: string): Promise<string> {
  const pages = join(source, 'content', language);
  const files = [
    ...(await readdir(pages)).map((page) => join(pages, page)),
    join(source, `i18n/locales/${language}.json`),
    join(source, 'i18n/languages.ts'),
  ];
  const texts = await Promise.all(files.map((file) => readFile(file, 'utf8')));
  return texts.join('');
}
