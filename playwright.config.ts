
import { defineConfig, devices } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(__dirname, '.env');
if (fs.existsSync(envPath)) {
  process.loadEnvFile(envPath);
}

const targetUrl = process.env.ITMS_BASE_URL;

if (!targetUrl || targetUrl !== 'https://itms.gctp.in') {
  throw new Error(
    `CRITICAL: ITMS_BASE_URL must be strictly set to 'https://itms.gctp.in'. Current value: '${targetUrl}'. Aborting to prevent accidental non-production execution.`
  );
}

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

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
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
