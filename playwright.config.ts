import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';
const ci = !!process.env.CI;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: ci,
  retries: ci ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'results/junit.xml' }]],
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [
    { name: 'api', testDir: 'tests/api' },
    // BROWSER_CHANNEL=chrome uses the Chrome already on your machine instead of a downloaded browser.
    { name: 'chromium', testDir: 'tests/ui', use: { ...devices['Desktop Chrome'], channel: process.env.BROWSER_CHANNEL } },
    ...(ci ? [
      { name: 'firefox', testDir: 'tests/ui', use: devices['Desktop Firefox'] },
      { name: 'webkit', testDir: 'tests/ui', use: devices['Desktop Safari'] },
    ] : []),
  ],
  webServer: { command: 'node app/server.mjs', url: baseURL, reuseExistingServer: !ci },
});
