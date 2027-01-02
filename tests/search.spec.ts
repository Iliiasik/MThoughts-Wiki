import { expect, openPage, test } from './test';

test('a result opens its page', async ({ page }) => {
  await openPage(page, '/comfort-system');
  const input = page.getByRole('searchbox');
  await input.fill('KubeJS');
  await input.blur();
  await page.getByRole('status').getByRole('link', { name: 'KubeJS' }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'KubeJS' })).toBeVisible();
  await expect(page.getByRole('status')).toBeHidden();
  await expect(input).toHaveValue('');
});

test('results are in the language of the page', async ({ page }) => {
  await openPage(page, '/ru/comfort-system');
  await page.getByRole('searchbox').fill('MVP');
  const results = page.getByRole('status').getByRole('link');
  await expect(results.first()).toHaveAttribute('href', /\/ru\//);
  for (const text of await results.allTextContents()) expect(text).toMatch(/[а-я]/i);
});

test('an unknown word finds nothing', async ({ page }) => {
  await openPage(page, '/comfort-system');
  await page.getByRole('searchbox').fill('qwertyuiop');
  await expect(page.getByRole('status')).toHaveText('Nothing found');
});

test('a word typed before the scripts load is found', async ({ page }) => {
  const { promise: typed, resolve: finishTyping } = Promise.withResolvers<void>();
  await page.route('**/assets/index-*.js', async (route) => {
    await typed;
    await route.continue();
  });
  await page.goto('./comfort-system', { waitUntil: 'commit' });
  await page.getByRole('searchbox').fill('KubeJS');
  finishTyping();
  await expect(page.getByRole('status').getByRole('link', { name: 'KubeJS' }).first()).toBeVisible();
});
