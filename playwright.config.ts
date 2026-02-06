import { defineConfig, devices } from '@playwright/test';
import { loadEnvironment } from './core/utils/env-loader';

loadEnvironment();

const isCI = process.env.CI === 'true';

export default defineConfig({
  timeout: parseInt(process.env.TEST_TIMEOUT || '120000', 10),
  testDir: './tests',
  globalSetup: './global-setup.ts',
  fullyParallel: false,
  forbidOnly: !!isCI,
  retries: isCI ? 1 : 0,
  workers: isCI ? 1 : 2,
  reporter: [['html'], ['list'], ['junit', { outputFile: 'test-results/junit.xml' }],
  ['json', { outputFile: 'test-results/results.json' }]],
  use: {
    baseURL: process.env.BASE_URL_UI || 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    storageState: 'auth-state.json',
  },
  projects: [
    {
      name: 'api-tests',
      testDir: './tests/api',
      testMatch: /.*\.spec\.ts/,
      use: {
        baseURL: process.env.BASE_URL_API || 'http://localhost:4000/api',
      },
    },
    {
      name: 'ui-tests',
      testDir: './tests/ui',
      testMatch: /.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL_UI || 'http://localhost:3000',
      },
    },
    {
      name: 'e2e-tests',
      testDir: './tests/e2e',
      testMatch: /.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: process.env.BASE_URL_UI || 'http://localhost:3000',
      },
    },
  ],
});
