import { addLanguage, LANGUAGES, readLanguage } from '@/i18n/languages';
import { PAGES } from '@/navigation';
import { expect, openPage, test } from './test';

const ENGLISH = ['/', '/404', ...PAGES.map(({ slug }) => `/${slug}`)];
const TRANSLATED = LANGUAGES.slice(1).flatMap((language) =>
  ['/', '/comfort-system', '/summary-screen'].map((path) => addLanguage(path, language)),
);

function findCutElements(): string[] {
  const isScrolled = (element: Element | null): boolean =>
    element !== null && (getComputedStyle(element).overflowX === 'auto' || isScrolled(element.parentElement));
  return [...document.querySelectorAll('body *')]
    .filter((element) => {
      const { left, right, width } = element.getBoundingClientRect();
      return width > 0 && (left < 0 || right > innerWidth + 1) && !isScrolled(element);
    })
    .map(({ outerHTML }) => outerHTML.slice(0, 200));
}

for (const path of [...ENGLISH, ...TRANSLATED]) {
  test(`${path} opens and fits the screen`, async ({ page }) => {
    await openPage(page, path);
    await expect(page.locator('html')).toHaveAttribute('lang', readLanguage(path).tag);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    expect(await page.evaluate(findCutElements)).toEqual([]);
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('a page is readable', async ({ page }) => {
    await openPage(page, '/ru/well-rested');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('article').getByRole('heading').first()).toBeVisible();
  });
});
