import { defineConfig, devices } from '@playwright/test';

const SITE = 'http://localhost:4173/MThoughts-Wiki/';
const isCi = Boolean(process.env.CI);

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  workers: isCi ? '100%' : undefined,
  reporter: 'list',
  expect: { timeout: 15_000 },
  use: { baseURL: SITE },
  webServer: { command: 'npm run preview', url: SITE, reuseExistingServer: !isCi },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'android', use: { ...devices['Pixel 7'], channel: 'chrome' } },
    ...(isCi ? [{ name: 'iphone', use: devices['iPhone 15 Pro'] }] : []),
  ],
});
