# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edge-cases\ITMS_Login_EdgeCases.spec.ts >> ITMS Login Corner and Edge Case Testing >> ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge
- Location: tests\edge-cases\ITMS_Login_EdgeCases.spec.ts:29:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: Failed unicode and emoji input edge case test: Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('*******', { exact: true })

```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e13]:
    - textbox "example@gctp.in" [active] [ref=e20]: தேர்வு பயனர்
    - generic [ref=e23]:
      - textbox "*******" [ref=e27]
      - button "toggle password visibility" [ref=e29] [cursor=pointer]
    - button "Login" [ref=e33] [cursor=pointer]
    - button "Forgot password ?" [ref=e35] [cursor=pointer]
    - generic:
      - paragraph
  - generic [ref=e36]:
    - button [ref=e40]:
      - link "Contact US" [ref=e41] [cursor=pointer]:
        - /url: /contactUs
    - button [ref=e43]:
      - link "Privacy Policy" [ref=e44] [cursor=pointer]:
        - /url: /privacyPolicy
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/login.fixture';
  2  | import { itmsLoginData } from '../../test-data/itms-login.data';
  3  | 
  4  | test.describe('ITMS Login Corner and Edge Case Testing', () => {
  5  |     test('ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge', async ({ loginPage }) => {
  6  |         try {
  7  |             await loginPage.expectOnLoginPage();
  8  |             await loginPage.fillUsername(itmsLoginData.edgeCases.longUsername);
  9  |             await loginPage.fillPassword(itmsLoginData.edgeCases.longPassword);
  10 |             await expect(loginPage.usernameInput).toBeVisible();
  11 |             await expect(loginPage.passwordInput).toBeVisible();
  12 |         } catch (error) {
  13 |             throw new Error(`Failed extreme input lengths edge case test: ${error}`);
  14 |         }
  15 |     });
  16 | 
  17 |     test('ITMS-LOGIN-EDGE-02 - Leading and trailing whitespace padding @edge', async ({ loginPage }) => {
  18 |         try {
  19 |             await loginPage.expectOnLoginPage();
  20 |             await loginPage.fillUsername(itmsLoginData.edgeCases.paddedUsername);
  21 |             await loginPage.fillPassword(itmsLoginData.edgeCases.paddedPassword);
  22 |             await loginPage.clickLogin();
  23 |             await loginPage.expectOnLoginPage();
  24 |         } catch (error) {
  25 |             throw new Error(`Failed whitespace padding edge case test: ${error}`);
  26 |         }
  27 |     });
  28 | 
  29 |     test('ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge', async ({ loginPage }) => {
  30 |         try {
  31 |             await loginPage.expectOnLoginPage();
  32 |             await loginPage.fillUsername(itmsLoginData.edgeCases.unicodeInput);
  33 |             await loginPage.fillPassword(itmsLoginData.edgeCases.emojiInput);
  34 |             await loginPage.clickLogin();
  35 |             await loginPage.expectOnLoginPage();
  36 |         } catch (error) {
> 37 |             throw new Error(`Failed unicode and emoji input edge case test: ${error}`);
     |                   ^ Error: Failed unicode and emoji input edge case test: Error: locator.fill: Test timeout of 30000ms exceeded.
  38 |         }
  39 |     });
  40 | 
  41 |     test('ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge', async ({ loginPage }) => {
  42 |         try {
  43 |             await loginPage.expectOnLoginPage();
  44 |             await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
  45 |             await loginPage.fillPassword(itmsLoginData.testCredentials.invalidCredentials.password);
  46 |             await Promise.all([
  47 |                 loginPage.clickLogin(),
  48 |                 loginPage.clickLogin(),
  49 |                 loginPage.clickLogin(),
  50 |             ]);
  51 |             await loginPage.expectOnLoginPage();
  52 |         } catch (error) {
  53 |             throw new Error(`Failed rapid multiple login clicks edge case test: ${error}`);
  54 |         }
  55 |     });
  56 | });
  57 | 
```