import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  workers: 1,
  timeout: 60_000,
  expect: {
    timeout: 8_000,
  },
  use: {
    baseURL: 'http://127.0.0.1:5189',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:5189',
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
  projects: [
    {
      name: 'node-sim',
      testDir: './tests/sim',
      timeout: 120_000,
    },
    {
      name: 'desktop-chrome',
      testDir: './tests/ui',
      testIgnore: /phase4-portrait\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chromium',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'mobile-landscape',
      testDir: './tests/ui',
      testIgnore: /phase4-portrait\.spec\.ts/,
      use: {
        ...devices['iPhone 13'],
        viewport: { width: 844, height: 390 },
        hasTouch: true,
        isMobile: true,
        defaultBrowserType: 'chromium',
        channel: 'chromium',
      },
    },
    {
      name: 'mobile-portrait',
      testDir: './tests/ui',
      testMatch: /phase4-portrait\.spec\.ts/,
      use: {
        ...devices['iPhone 13'],
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        defaultBrowserType: 'chromium',
        channel: 'chromium',
      },
    },
  ],
});
