import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  reporter: 'line',
  use: {
    baseURL: 'http://127.0.0.1:5193',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:5193',
    reuseExistingServer: true,
    timeout: 30_000,
  },
  projects: [
    {
      name: 'node-sim',
      testMatch: /tests\/sim\/.*\.spec\.ts/,
    },
    {
      name: 'desktop-chrome',
      testMatch: /tests\/ui\/.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
        launchOptions: {
          args: ['--use-gl=angle', '--use-angle=swiftshader'],
        },
      },
    },
    {
      name: 'mobile-landscape',
      testMatch: /tests\/ui\/phase[3456]\.spec\.ts/,
      use: {
        ...devices['Pixel 7 landscape'],
        viewport: { width: 844, height: 390 },
        hasTouch: true,
        isMobile: true,
        launchOptions: {
          args: ['--use-gl=angle', '--use-angle=swiftshader'],
        },
      },
    },
  ],
});
