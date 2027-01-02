import { preloadTextures } from '@/components/game/drawing/textures';
import type { Language } from '@/i18n/languages';
import { HOME, loadDocument } from '@/lib/documents';
import { preloadShots } from '@/lib/images';
import { PAGES } from '@/navigation';

let hasAssets = false;

function preloadAssets(): void {
  if (hasAssets) return;
  hasAssets = true;
  preloadTextures();
  void document.fonts.load('1em Monocraft');
  void preloadShots();
}

export async function preloadPages(language: Language): Promise<void> {
  await Promise.allSettled([HOME, ...PAGES.map(({ slug }) => slug)].map((slug) => loadDocument(language, slug)));
  preloadAssets();
}
