# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: negative\ITMS_Login_Negative.spec.ts >> ITMS Login Negative Testing >> ITMS-LOGIN-NEG-01 - Login with malformed username: "user@" @negative
- Location: tests\negative\ITMS_Login_Negative.spec.ts:6:9

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: Failed negative malformed username test for "user@": Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByPlaceholder('*******', { exact: true })
    - locator resolved to <input value="" id=":r4:" type="password" aria-invalid="false" placeholder="*******" autocomplete="current-password" class="MuiInputBase-input MuiInput-input MuiInputBase-inputAdornedStart MuiInputBase-inputAdornedEnd css-mnn31"/>

```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e11]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e12]:
    - textbox "example@gctp.in" [active] [ref=e19]: user@
    - generic [ref=e22]:
      - textbox "*******" [ref=e26]
      - button "toggle password visibility" [ref=e28] [cursor=pointer]
    - button "Login" [ref=e32] [cursor=pointer]
    - button "Forgot password ?" [ref=e34] [cursor=pointer]
    - generic:
      - paragraph
  - generic [ref=e35]:
    - button [ref=e39]:
      - link "Contact US" [ref=e40] [cursor=pointer]:
        - /url: /contactUs
    - button [ref=e42]:
      - link "Privacy Policy" [ref=e43] [cursor=pointer]:
        - /url: /privacyPolicy
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/login.fixture';
  2  | import { itmsLoginData } from '../../test-data/itms-login.data';
  3  | 
  4  | test.describe('ITMS Login Negative Testing', () => {
  5  |     for (const malformedUsername of itmsLoginData.negative.malformedUsernames) {
  6  |         test(`ITMS-LOGIN-NEG-01 - Login with malformed username: "${malformedUsername}" @negative`, async ({ loginPage }) => {
  7  |             try {
  8  |                 await loginPage.expectOnLoginPage();
  9  |                 await loginPage.login(malformedUsername, itmsLoginData.testCredentials.blankUsername.password);
  10 |                 await loginPage.expectOnLoginPage();
  11 |             } catch (error) {
> 12 |                 throw new Error(`Failed negative malformed username test for "${malformedUsername}": ${error}`);
     |                       ^ Error: Failed negative malformed username test for "user@": Error: locator.fill: Test timeout of 30000ms exceeded.
  13 |             }
  14 |         });
  15 |     }
  16 | 
  17 |     for (const shortPassword of itmsLoginData.negative.shortPasswords) {
  18 |         test(`ITMS-LOGIN-NEG-02 - Login with weak/short password: "${shortPassword}" @negative`, async ({ loginPage }) => {
  19 |             try {
  20 |                 await loginPage.expectOnLoginPage();
  21 |                 await loginPage.login(itmsLoginData.testCredentials.invalidCredentials.username, shortPassword);
  22 |                 await loginPage.expectOnLoginPage();
  23 |             } catch (error) {
  24 |                 throw new Error(`Failed negative short password test: ${error}`);
  25 |             }
  26 |         });
  27 |     }
  28 | });
  29 | 
```