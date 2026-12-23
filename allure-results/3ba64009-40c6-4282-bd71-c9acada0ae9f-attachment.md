# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: edge-cases\ITMS_Login_EdgeCases.spec.ts >> ITMS Login Corner and Edge Case Testing >> ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge
- Location: tests\edge-cases\ITMS_Login_EdgeCases.spec.ts:36:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: Failed unicode and emoji input edge case test: Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Login', exact: true })
    - locator resolved to <button tabindex="0" type="submit" class="MuiButtonBase-root MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary MuiButton-root MuiButton-contained MuiButton-containedPrimary MuiButton-sizeMedium MuiButton-containedSizeMedium MuiButton-colorPrimary jss56 css-7t1mwa">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - banner [ref=e6]:
    - generic [ref=e7]:
      - button "menu" [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - img "Nature" [ref=e12]
        - generic [ref=e13]:
          - generic [ref=e14]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
          - generic [ref=e15]: ஒருங்கிணைந்த போக்குவரத்து மேலாண்மை அமைப்பு
      - generic [ref=e16]:
        - button "CHENNAI" [ref=e18] [cursor=pointer]
        - generic [ref=e25]:
          - combobox [ref=e26] [cursor=pointer]: English
          - textbox [aria-hidden]: en
        - button "incident notifications" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: "0"
        - button "theme" [ref=e31] [cursor=pointer]
        - button "account of current user" [ref=e34] [cursor=pointer]
  - generic [ref=e38]:
    - generic [ref=e39]:
      - generic [ref=e40]: Map View
      - tablist [ref=e45]:
        - tab "ITMS" [selected] [ref=e46] [cursor=pointer]
        - tab "LIVE MONITORING" [ref=e47] [cursor=pointer]
      - generic [ref=e49]: 23-12-2026 10:23 AM
    - tabpanel [ref=e51]:
      - generic [ref=e52]:
        - generic [ref=e54]:
          - generic:
            - generic:
              - button "+" [ref=e58] [cursor=pointer]
              - button "−" [ref=e59] [cursor=pointer]
            - button "⤢" [ref=e61] [cursor=pointer]
        - generic [ref=e62] [cursor=pointer]
        - generic [ref=e66] [cursor=pointer]
        - generic [ref=e69] [cursor=pointer]
        - generic [ref=e72] [cursor=pointer]: LEGENDS
        - generic [ref=e75] [cursor=pointer]
        - generic [ref=e78] [cursor=pointer]:
          - generic [ref=e79]:
            - generic [ref=e80]: Start Date
            - generic [ref=e81]:
              - textbox "Start Date" [ref=e82]:
                - /placeholder: MM/DD/YYYY
                - text: 12/22/2026
              - button "Choose date, selected date is Dec 22, 2026" [ref=e84]
          - generic [ref=e87]:
            - generic [ref=e88]: End Date
            - generic [ref=e89]:
              - textbox "End Date" [ref=e90]:
                - /placeholder: MM/DD/YYYY
                - text: 12/23/2026
              - button "Choose date, selected date is Dec 23, 2026" [ref=e92]
          - button "Apply" [ref=e95]
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/login.fixture';
  2  | import { itmsLoginData } from '../../test-data/itms-login.data';
  3  | 
  4  | test.describe('ITMS Login Corner and Edge Case Testing', () => {
  5  |     test.describe('ITMS-LOGIN-EDGE-01 Timeout Configuration', () => {
  6  |         test.describe.configure({ timeout: 60_000 });
  7  | 
  8  |         test('ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge', async ({ loginPage }) => {
  9  |             try {
  10 |                 await loginPage.expectOnLoginPage();
  11 |                 await loginPage.usernameInput.waitFor({ state: 'visible' });
  12 |                 await loginPage.fillUsername(itmsLoginData.edgeCases.longUsername);
  13 |                 await loginPage.fillPassword(itmsLoginData.edgeCases.longPassword);
  14 |                 await expect(loginPage.usernameInput).toBeVisible();
  15 |                 await expect(loginPage.passwordInput).toBeVisible();
  16 |             } catch (error) {
  17 |                 throw new Error(`Failed extreme input lengths edge case test: ${error}`);
  18 |             }
  19 |         });
  20 |     });
  21 | 
  22 |     test('ITMS-LOGIN-EDGE-02 - Leading and trailing whitespace padding @edge', async ({ loginPage }) => {
  23 |         test.setTimeout(60_000);
  24 |         try {
  25 |             await loginPage.expectOnLoginPage();
  26 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  27 |             await loginPage.fillUsername(itmsLoginData.edgeCases.paddedUsername);
  28 |             await loginPage.fillPassword(itmsLoginData.edgeCases.paddedPassword);
  29 |             await loginPage.clickLogin();
  30 |             await loginPage.expectOnLoginPage();
  31 |         } catch (error) {
  32 |             throw new Error(`Failed whitespace padding edge case test: ${error}`);
  33 |         }
  34 |     });
  35 | 
  36 |     test('ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge', async ({ loginPage }) => {
  37 |         test.setTimeout(60_000);
  38 |         try {
  39 |             await loginPage.expectOnLoginPage();
  40 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  41 |             await loginPage.fillUsername(itmsLoginData.edgeCases.unicodeInput);
  42 |             await loginPage.fillPassword(itmsLoginData.edgeCases.emojiInput);
  43 |             await loginPage.clickLogin();
  44 |             await loginPage.expectOnLoginPage();
  45 |         } catch (error) {
> 46 |             throw new Error(`Failed unicode and emoji input edge case test: ${error}`);
     |                   ^ Error: Failed unicode and emoji input edge case test: Error: locator.click: Test timeout of 60000ms exceeded.
  47 |         }
  48 |     });
  49 | 
  50 |     test('ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge', async ({ loginPage }) => {
  51 |         test.setTimeout(60_000);
  52 |         try {
  53 |             await loginPage.expectOnLoginPage();
  54 |             await loginPage.usernameInput.waitFor({ state: 'visible' });
  55 |             await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
  56 |             await loginPage.fillPassword(itmsLoginData.testCredentials.invalidCredentials.password);
  57 |             await Promise.all([
  58 |                 loginPage.clickLogin(),
  59 |                 loginPage.clickLogin(),
  60 |                 loginPage.clickLogin(),
  61 |             ]);
  62 |             await expect(loginPage.usernameInput).toBeVisible();
  63 |             await expect(loginPage.passwordInput).toBeVisible();
  64 |         } catch (error) {
  65 |             throw new Error(`Failed rapid multiple login clicks edge case test: ${error}`);
  66 |         }
  67 |     });
  68 | });
  69 | 
```