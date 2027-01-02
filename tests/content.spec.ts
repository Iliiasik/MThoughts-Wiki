import { expect, openPage, test } from './test';

test('a picture opens in full size and closes', async ({ page }) => {
  await openPage(page, '/config');
  const preview = page.getByRole('button', { name: 'open in full size' }).first();
  const viewer = page.getByRole('dialog', { name: 'Main page of the config menu' });
  await preview.click();
  await expect(viewer).toBeVisible();
  await viewer.click();
  await expect(viewer).toBeHidden();
  await preview.click();
  await expect(viewer).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(viewer).toBeHidden();
});

test('a tab is remembered on other pages', async ({ page }) => {
  await openPage(page, '/comfort-system');
  await page.getByRole('tab', { name: '1.20.1' }).click();
  await expect(page.getByRole('tabpanel', { name: '1.20.1' })).toBeVisible();
  await expect(page.getByRole('tabpanel', { name: '1.21.1' })).toBeHidden();
  await openPage(page, '/config');
  await expect(page.getByRole('tab', { name: '1.20.1' })).toHaveAttribute('aria-selected', 'true');
});

test('arrow keys switch tabs', async ({ page }) => {
  await openPage(page, '/comfort-system');
  await page.getByRole('tab', { name: 'Lighting' }).click();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { name: 'Dark' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: 'Dark' })).toBeVisible();
});

test('Copy puts the code on the clipboard', async ({ page, context, browserName }) => {
  test.skip(browserName !== 'chromium', 'Only Chromium can read the clipboard in tests');
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await openPage(page, '/kubejs');
  const code = page.locator('pre').first();
  await code.hover();
  await page.getByRole('button', { name: 'Copy' }).first().click();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied.replaceAll('\r\n', '\n')).toBe(await code.textContent());
});

test('the summary card turns and shows rewards', async ({ page, isMobile }) => {
  await openPage(page, '/summary-screen');
  const card = page.getByRole('figure').filter({ has: page.getByRole('button', { name: 'Next card' }) });
  await expect(card.getByRole('img', { name: /^Tima became MVP/ })).toBeVisible();
  const head = card.getByRole('button', { name: /^Rewards/ });
  const tooltip = head.locator('svg').first();
  await expect(tooltip).toBeHidden();
  await (isMobile ? head.tap() : head.hover());
  await expect(tooltip).toBeVisible();
  await card.getByRole('button', { name: 'Next card' }).click();
  await expect(card.getByRole('img', { name: /^Since you last slept/ })).toBeVisible();
});
