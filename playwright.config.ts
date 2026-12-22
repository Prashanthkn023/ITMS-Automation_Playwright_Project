
import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(__dirname, '.env');
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

process.env.ITMS_STORAGE_STATE = process.env.ITMS_STORAGE_STATE || path.resolve(__dirname, 'playwright/.auth/user.json');

const targetUrl = process.env.ITMS_BASE_URL;

if (!targetUrl || targetUrl !== 'https://itms.gctp.in') {
  throw new Error(
    `CRITICAL: ITMS_BASE_URL must be strictly set to 'https://itms.gctp.in'. Current value: '${targetUrl}'. Aborting to prevent accidental non-production execution.`
  );
}

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  // Test timeout
  timeout: 90_000,

  // Failures can be retried
  retries: 2,

  // Limit workers
  workers: 2,

  // Reporters
  reporter: [
    ['list'],

    ['html'],

    ['json', {
      outputFile: 'automation-results.json',
    }],

    ['allure-playwright', {
      detail: true,
      resultsDir: 'allure-results',
      suiteTitle: false,
    }],

    ['./utils/excelReportGenerator.ts'],
  ],

  use: {
    trace: 'on-first-retry',
    navigationTimeout: 60_000,
    actionTimeout: 30_000,
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    locale: 'en-US',
    timezoneId: 'Asia/Kolkata',
    extraHTTPHeaders: {
      'Accept-Language': 'en-US,en;q=0.9',
    },
  },

  projects: [
    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-blink-features=AutomationControlled'],
        },
      },
    },
    {
      name: 'chromium',
      testIgnore: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/user.json',
        launchOptions: {
          args: ['--disable-blink-features=AutomationControlled'],
        },
      },
      dependencies: ['setup'],
    },
    {
      name: 'chromium-login',
      testMatch: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-blink-features=AutomationControlled'],
        },
      },
    },

    {
      name: 'firefox',
      testIgnore: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Firefox'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'firefox-login',
      testMatch: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      testIgnore: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Safari'],
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },
    {
      name: 'webkit-login',
      testMatch: /.*Login.*\.spec\.ts/,
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
