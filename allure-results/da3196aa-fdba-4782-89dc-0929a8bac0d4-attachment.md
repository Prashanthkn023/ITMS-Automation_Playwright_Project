# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edge-cases\ITMS_Login_EdgeCases.spec.ts >> ITMS Login Corner and Edge Case Testing >> ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge
- Location: tests\edge-cases\ITMS_Login_EdgeCases.spec.ts:57:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: Failed rapid multiple login clicks edge case test: Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "https://itms.gctp.in/", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
  3  | import { itmsLoginData } from '../../test-data/itms-login.data';
  4  | 
  5  | test.describe('ITMS Login Corner and Edge Case Testing', () => {
  6  |     test.describe('ITMS-LOGIN-EDGE-01 Timeout Configuration', () => {
  7  |         test.describe.configure({ timeout: 60_000 });
  8  | 
  9  |         test('ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge', async ({ page }) => {
  10 |             const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
  11 |             try {
  12 |                 await loginPage.goto();
  13 |                 await loginPage.expectOnLoginPage();
  14 |                 await loginPage.usernameInput.waitFor({ state: 'visible' });
  15 |                 await loginPage.fillUsername(itmsLoginData.edgeCases.longUsername);
  16 |                 await loginPage.fillPassword(itmsLoginData.edgeCases.longPassword);
  17 |                 await expect(loginPage.usernameInput).toBeVisible();
  18 |                 await expect(loginPage.passwordInput).toBeVisible();
  19 |             } catch (error) {
  20 |                 throw new Error(`Failed extreme input lengths edge case test: ${error}`);
  21 |             }
  22 |         });
  23 |     });
  24 | 
  25 |     test('ITMS-LOGIN-EDGE-02 - Leading and trailing whitespace padding @edge', async ({ page }) => {
  26 |         test.setTimeout(60_000);
  27 |         const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
  28 |         try {
  29 |             await loginPage.goto();
  30 |             await loginPage.expectOnLoginPage();
  31 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  32 |             await loginPage.fillUsername(itmsLoginData.edgeCases.paddedUsername);
  33 |             await loginPage.fillPassword(itmsLoginData.edgeCases.paddedPassword);
  34 |             await loginPage.clickLogin();
  35 |             await loginPage.expectOnLoginPage();
  36 |         } catch (error) {
  37 |             throw new Error(`Failed whitespace padding edge case test: ${error}`);
  38 |         }
  39 |     });
  40 | 
  41 |     test('ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge', async ({ page }) => {
  42 |         test.setTimeout(60_000);
  43 |         const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
  44 |         try {
  45 |             await loginPage.goto();
  46 |             await loginPage.expectOnLoginPage();
  47 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  48 |             await loginPage.fillUsername(itmsLoginData.edgeCases.unicodeInput);
  49 |             await loginPage.fillPassword(itmsLoginData.edgeCases.emojiInput);
  50 |             await loginPage.clickLogin();
  51 |             await loginPage.expectOnLoginPage();
  52 |         } catch (error) {
  53 |             throw new Error(`Failed unicode and emoji input edge case test: ${error}`);
  54 |         }
  55 |     });
  56 | 
  57 |     test('ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge', async ({ page }) => {
  58 |         test.setTimeout(60_000);
  59 |         const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
  60 |         try {
  61 |             await loginPage.goto();
  62 |             await loginPage.expectOnLoginPage();
  63 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  64 |             await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
  65 |             await loginPage.fillPassword(itmsLoginData.testCredentials.invalidCredentials.password);
  66 |             await Promise.all([
  67 |                 loginPage.clickLogin(),
  68 |                 loginPage.clickLogin(),
  69 |                 loginPage.clickLogin(),
  70 |             ]);
  71 |             await expect(loginPage.usernameInput).toBeVisible();
  72 |             await expect(loginPage.passwordInput).toBeVisible();
  73 |         } catch (error) {
> 74 |             throw new Error(`Failed rapid multiple login clicks edge case test: ${error}`);
     |                   ^ Error: Failed rapid multiple login clicks edge case test: Error: page.goto: Test timeout of 60000ms exceeded.
  75 |         }
  76 |     });
  77 | });
  78 | 
```