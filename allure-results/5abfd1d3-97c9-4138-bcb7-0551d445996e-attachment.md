# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: negative\ITMS_Login_Negative.spec.ts >> ITMS Login Negative Testing >> ITMS-LOGIN-NEG-02 - Login with weak/short password: "123" @negative
- Location: tests\negative\ITMS_Login_Negative.spec.ts:20:9

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: Failed negative short password test: Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Login', exact: true })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e8]:
    - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
    - generic [ref=e13]:
      - textbox [ref=e20]:
        - /placeholder: example@gctp.in
        - text: invalid_test_user
      - generic [ref=e23]:
        - textbox [ref=e27]:
          - /placeholder: "*******"
          - text: "123"
        - button [ref=e29] [cursor=pointer]
      - button [ref=e33] [cursor=pointer]: Login
      - button [ref=e35] [cursor=pointer]: Forgot password ?
    - generic [ref=e36]:
      - button [ref=e40]:
        - link [ref=e41] [cursor=pointer]:
          - /url: /contactUs
          - text: Contact US
      - button [ref=e43]:
        - link [ref=e44] [cursor=pointer]:
          - /url: /privacyPolicy
          - text: Privacy Policy
  - dialog "Session expired" [ref=e47]:
    - heading "Session expired" [level=2] [ref=e48]
    - paragraph [ref=e50]: Your session has expired for security reasons. Please log in again to continue.
    - button "LOGIN" [ref=e52] [cursor=pointer]
```

# Test source

```ts
  1  | import { test, expect } from '../../fixtures/login.fixture';
  2  | import { itmsLoginData } from '../../test-data/itms-login.data';
  3  | 
  4  | test.describe('ITMS Login Negative Testing', () => {
  5  |     for (const malformedUsername of itmsLoginData.negative.malformedUsernames) {
  6  |         test(`ITMS-LOGIN-NEG-01 - Login with malformed username: "${malformedUsername}" @negative`, async ({ loginPage }) => {
  7  |             test.setTimeout(60_000);
  8  |             try {
  9  |                 await loginPage.expectOnLoginPage();
  10 |                 await loginPage.usernameInput.waitFor({ state: 'visible' });
  11 |                 await loginPage.login(malformedUsername, itmsLoginData.testCredentials.blankUsername.password);
  12 |                 await loginPage.expectOnLoginPage();
  13 |             } catch (error) {
  14 |                 throw new Error(`Failed negative malformed username test for "${malformedUsername}": ${error}`);
  15 |             }
  16 |         });
  17 |     }
  18 | 
  19 |     for (const shortPassword of itmsLoginData.negative.shortPasswords) {
  20 |         test(`ITMS-LOGIN-NEG-02 - Login with weak/short password: "${shortPassword}" @negative`, async ({ loginPage }) => {
  21 |             test.setTimeout(60_000);
  22 |             try {
  23 |                 await loginPage.expectOnLoginPage();
  24 |                 await loginPage.usernameInput.waitFor({ state: 'visible' });
  25 |                 await loginPage.login(itmsLoginData.testCredentials.invalidCredentials.username, shortPassword);
  26 |                 await loginPage.expectOnLoginPage();
  27 |             } catch (error) {
> 28 |                 throw new Error(`Failed negative short password test: ${error}`);
     |                       ^ Error: Failed negative short password test: Error: locator.click: Test timeout of 60000ms exceeded.
  29 |             }
  30 |         });
  31 |     }
  32 | });
  33 | 
```