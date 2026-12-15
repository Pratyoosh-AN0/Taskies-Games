import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 8_000,
  },
  use: {
    baseURL: 'http://127.0.0.1:5188',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:5188',
    reuseExistingServer: !process.env.CI,
    timeout: 20_000,
  },
  projects: [
    {
      name: 'node-sim',
      testDir: './tests/sim',
      timeout: 180_000,
    },
    {
      name: 'desktop-chrome',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'mobile-chrome',
      testDir: './tests/ui',
      use: {
        ...devices['iPhone 13'],
        defaultBrowserType: 'chromium',
        channel: 'chromium',
      },
    },
    {
      name: 'mobile-landscape',
      testDir: './tests/ui',
      use: {
        ...devices['iPhone 13'],
        viewport: { width: 844, height: 390 },
        hasTouch: true,
        isMobile: true,
        defaultBrowserType: 'chromium',
        channel: 'chromium',
      },
    },
  ],
});
