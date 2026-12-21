# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: security\ITMS_Login_Security.spec.ts >> ITMS Login Security Testing >> ITMS-LOGIN-S09 - Session cookie Secure and SameSite attributes @security
- Location: tests\security\ITMS_Login_Security.spec.ts:81:5

# Error details

```
Error: page.goto: NS_ERROR_UNKNOWN_HOST
Call log:
  - navigating to "https://itms.gctp.in/", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- article [ref=e3]:
  - generic [ref=e6]:
    - heading "Server Not Found" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - text: Nightly can’t connect to the server at
      - strong [ref=e9]: itms.gctp.in
      - text: .
    - generic [ref=e10]:
      - heading "What can you do about it?" [level=3] [ref=e11]
      - list [ref=e12]:
        - listitem [ref=e13]: Check to make sure you’ve typed the website address correctly and try again in a few moments.
        - listitem [ref=e14]: Check your network connection.
        - listitem [ref=e15]: Check that Nightly has permission to access the web (you might be connected but behind a firewall).
    - paragraph [ref=e16]:
      - link "Learn more…" [ref=e17] [cursor=pointer]:
        - /url: https://support.mozilla.org/1/firefox/159.0/WINNT/en-US/server-not-found-connection-problem
    - button "Try Again" [ref=e20]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | 
  3  | export class ITMSLoginPage {
  4  |     readonly page: Page;
  5  |     readonly usernameInput: Locator;
  6  |     readonly passwordInput: Locator;
  7  |     readonly loginButton: Locator;
  8  |     readonly forgotPasswordButton: Locator;
  9  |     readonly passwordToggleButton: Locator;
  10 |     readonly errorMessage: Locator;
  11 |     readonly forgotPasswordHeading: Locator;
  12 |     readonly baseUrl: string;
  13 |     readonly dashboardHeading: string;
  14 | 
  15 |     constructor(page: Page, messages?: { invalidCredentials: string; resetPageHeading: string; dashboardHeading?: string }) {
  16 |         this.page = page;
  17 |         if (!process.env.ITMS_BASE_URL) {
  18 |             throw new Error('ITMS_BASE_URL environment variable is not configured. Aborting execution to prevent accidental production targeting.');
  19 |         }
  20 |         this.baseUrl = process.env.ITMS_BASE_URL;
  21 |         this.usernameInput = this.page.getByPlaceholder('example@gctp.in', { exact: true });
  22 |         this.passwordInput = this.page.getByPlaceholder('*******', { exact: true });
  23 |         this.loginButton = this.page.getByRole('button', { name: 'Login', exact: true });
  24 |         this.forgotPasswordButton = this.page.getByRole('button', { name: 'Forgot password ?', exact: true });
  25 |         this.passwordToggleButton = this.page.getByRole('button', { name: 'toggle password visibility', exact: true });
  26 |         this.errorMessage = this.page.getByText(messages?.invalidCredentials ?? '', { exact: true });
  27 |         this.forgotPasswordHeading = this.page.getByRole('heading', { name: messages?.resetPageHeading ?? 'Forgot Password', exact: true });
  28 |         this.dashboardHeading = messages?.dashboardHeading ?? 'INTEGRATED TRAFFIC MANAGEMENT SYSTEM';
  29 |     }
  30 | 
  31 |     async goto(): Promise<void> {
> 32 |         await this.page.goto(this.baseUrl, { waitUntil: 'domcontentloaded' });
     |                         ^ Error: page.goto: NS_ERROR_UNKNOWN_HOST
  33 |         await this.expectOnLoginPage();
  34 |     }
  35 | 
  36 |     async login(username: string, password: string): Promise<void> {
  37 |         await this.fillUsername(username);
  38 |         await this.fillPassword(password);
  39 |         await this.clickLogin();
  40 |     }
  41 | 
  42 |     async fillUsername(username: string): Promise<void> {
  43 |         await this.usernameInput.fill(username);
  44 |     }
  45 | 
  46 |     async fillPassword(password: string): Promise<void> {
  47 |         await this.passwordInput.fill(password);
  48 |     }
  49 | 
  50 |     async clickLogin(): Promise<void> {
  51 |         await this.loginButton.click();
  52 |     }
  53 | 
  54 |     async togglePasswordVisibility(): Promise<void> {
  55 |         await this.passwordToggleButton.click();
  56 |     }
  57 | 
  58 |     async clickForgotPassword(): Promise<void> {
  59 |         await this.forgotPasswordButton.click();
  60 |     }
  61 | 
  62 |     async setRememberMe(_checked: boolean): Promise<void> {
  63 |         throw new Error('Remember Me control was not identifiable on the live page.');
  64 |     }
  65 | 
  66 |     async logout(): Promise<void> {
  67 |         throw new Error('Logout control could not be verified because live authentication was rejected.');
  68 |     }
  69 | 
  70 |     getErrorMessage(): Locator {
  71 |         return this.errorMessage;
  72 |     }
  73 | 
  74 |     async expectOnLiveMaps(): Promise<void> {
  75 |         const expectedUrl = new URL('/live-maps-itms', this.baseUrl).toString();
  76 |         await expect(this.page).toHaveURL(expectedUrl);
  77 |         await expect(this.page.getByText(this.dashboardHeading, { exact: false })).toBeVisible();
  78 |     }
  79 | 
  80 |     async expectOnLoginPage(): Promise<void> {
  81 |         await expect(this.usernameInput).toBeVisible();
  82 |         await expect(this.passwordInput).toBeVisible();
  83 |     }
  84 | }
  85 | 
  86 | // Backward-compatible export for existing imports.
  87 | export { ITMSLoginPage as ITMSLoginpage };
  88 | 
```