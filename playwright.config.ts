import { defineConfig, devices } from '@playwright/test';

const isCI = Boolean(
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.CI
);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  workers: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL: 'http://127.0.0.1:5174',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'fr-FR',
    ...devices['iPhone 13'],
    browserName: 'chromium',
  },
  webServer: [
    {
      command: 'PORT=4100 CORS_ORIGIN=http://127.0.0.1:5174 AUTH_RATE_LIMIT_MAX=200 npx tsx src/e2eServer.ts',
      cwd: './backend',
      url: 'http://127.0.0.1:4100/api/health',
      reuseExistingServer: !isCI,
      timeout: 30_000,
    },
    {
      command: 'VITE_PORT=5174 VITE_API_PROXY_TARGET=http://127.0.0.1:4100 npm run dev -- --host 127.0.0.1',
      cwd: './frontend',
      url: 'http://127.0.0.1:5174',
      reuseExistingServer: !isCI,
      timeout: 30_000,
    },
  ],
});
