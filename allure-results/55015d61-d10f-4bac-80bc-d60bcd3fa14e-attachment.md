# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> authenticate
- Location: tests\auth.setup.ts:9:1

# Error details

```
ReferenceError: test is not defined
```

# Test source

```ts
  1  | import { test as setup } from '@playwright/test';
  2  | import { ITMSLoginPage } from '../pages/ITMSLoginPage';
  3  | import { itmsLoginData } from '../test-data/itms-login.data';
  4  | import fs from 'fs';
  5  | import path from 'path';
  6  | 
  7  | const authFile = path.resolve(__dirname, '../playwright/.auth/user.json');
  8  | 
  9  | setup('authenticate', async ({ page }) => {
> 10 |     test.setTimeout(90_000);
     |     ^ ReferenceError: test is not defined
  11 |     const envPath = path.resolve(__dirname, '../.env');
  12 |     if (fs.existsSync(envPath) && !process.env.ITMS_USERNAME) {
  13 |         process.loadEnvFile(envPath);
  14 |     }
  15 |     const username = process.env.ITMS_USERNAME || itmsLoginData.credentials.username;
  16 |     const password = process.env.ITMS_PASSWORD || itmsLoginData.credentials.password;
  17 | 
  18 |     if (!username || !password) {
  19 |         throw new Error('ITMS_USERNAME and ITMS_PASSWORD must be configured in environment for authentication setup.');
  20 |     }
  21 | 
  22 |     const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
  23 |     await loginPage.goto();
  24 |     await loginPage.login(username, password);
  25 |     await loginPage.expectOnLiveMaps();
  26 | 
  27 |     const authDir = path.dirname(authFile);
  28 |     if (!fs.existsSync(authDir)) {
  29 |         fs.mkdirSync(authDir, { recursive: true });
  30 |     }
  31 | 
  32 |     await page.context().storageState({ path: authFile });
  33 | });
  34 | 
```