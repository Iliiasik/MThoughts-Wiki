import { expect, openPage, test } from './test';

test('the home menu opens a page and Back returns', async ({ page }) => {
  await openPage(page, '/');
  await page.getByRole('navigation', { name: 'Pages' }).getByRole('link', { name: 'Comfort' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Comfort' })).toBeVisible();
  await expect(page).toHaveURL(/\/comfort-system$/);
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1, name: 'Midnight Thoughts' })).toBeVisible();
});

test('Next and Previous turn pages', async ({ page }) => {
  await openPage(page, '/comfort-system');
  const pager = page.getByRole('navigation', { name: 'Previous and next page' });
  await pager.getByRole('link', { name: 'Next' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Well Rested' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await pager.getByRole('link', { name: 'Previous' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Comfort' })).toBeVisible();
});

test('a link to a section stops below the header', async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await openPage(page, '/comfort-system');
  const contents = page.getByRole('navigation', { name: 'On this page' });
  if (isMobile) await contents.getByRole('button').click();
  await contents.getByRole('link', { name: 'Block lists' }).click();
  await expect(page).toHaveURL(/#block-lists$/);
  const heading = page.getByRole('heading', { name: 'Block lists' });
  await expect(heading).toBeInViewport();
  const above = await (isMobile ? contents : page.getByRole('banner')).boundingBox();
  const { y } = (await heading.boundingBox()) ?? { y: 0 };
  expect(y).toBeGreaterThan((above?.y ?? 0) + (above?.height ?? 0));
});

test('the language menu keeps the page', async ({ page, isMobile }) => {
  await openPage(page, '/well-rested');
  if (isMobile) await page.getByRole('banner').getByRole('button', { name: 'Menu' }).click();
  await page.getByRole('button', { name: 'Language: English' }).click();
  await page.getByRole('link', { name: 'Русский' }).click();
  await expect(page).toHaveURL(/\/ru\/well-rested$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  await expect(page.locator('h1')).not.toHaveText('Well Rested');
});

test('the phone menu stays open after a choice and closes outside', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The menu exists only on small screens');
  await openPage(page, '/comfort-system');
  await page.getByRole('banner').getByRole('button', { name: 'Menu' }).tap();
  const menu = page.getByRole('dialog', { name: 'Menu' });
  await menu.getByRole('link', { name: 'Themes' }).tap();
  await expect(page).toHaveURL(/\/themes$/);
  await expect(menu).toBeVisible();
  await page.touchscreen.tap(10, 300);
  await expect(menu).toBeHidden();
  await expect(page.getByRole('heading', { level: 1, name: 'Themes' })).toBeVisible();
});
