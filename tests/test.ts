import { test as base, expect, type Page } from '@playwright/test';

export { expect };

export const test = base.extend<{ errors: string[] }>({
  errors: [
    async ({ page }, use) => {
      const errors: string[] = [];
      page.on('pageerror', ({ message }) => errors.push(message));
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      await page.route('**/beacon.min.js', (route) => route.fulfill({ contentType: 'text/javascript', body: '' }));
      await use(errors);
      expect(errors).toEqual([]);
    },
    { auto: true },
  ],
});

export async function openPage(page: Page, path: string): Promise<void> {
  await page.goto(`.${path}`, { waitUntil: 'networkidle' });
}
