# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_overview.spec.ts >> ITMS Incident Management - Overview and List Testing >> TC_IM_12 - Verify the working of filter table functionality in Incident Overview page (Visibility Check) @functional
- Location: tests\incident-management\incident_overview.spec.ts:48:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loginPage".
```

```
Error: expect(locator).toBeVisible() failed

Locator: getByPlaceholder('example@gctp.in', { exact: true })
Expected: visible
Error: Test timeout of 30000ms exceeded.

Call log:
  - Expect "toBeVisible" getByPlaceholder('example@gctp.in', { exact: true }) with timeout 20000ms
  - waiting for getByPlaceholder('example@gctp.in', { exact: true })
  - Test timeout of 30000ms exceeded.

```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e13]:
    - textbox "example@gctp.in" [ref=e20]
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
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { gotoWithRetry } from '../utils/navigation';
  3  | 
  4  | export class ITMSLoginPage {
  5  |     readonly page: Page;
  6  |     readonly usernameInput: Locator;
  7  |     readonly passwordInput: Locator;
  8  |     readonly loginButton: Locator;
  9  |     readonly forgotPasswordButton: Locator;
  10 |     readonly passwordToggleButton: Locator;
  11 |     readonly errorMessage: Locator;
  12 |     readonly forgotPasswordHeading: Locator;
  13 |     readonly baseUrl: string;
  14 |     readonly dashboardHeading: string;
  15 | 
  16 |     constructor(page: Page, messages?: { invalidCredentials: string; resetPageHeading: string; dashboardHeading?: string }) {
  17 |         this.page = page;
  18 |         if (!process.env.ITMS_BASE_URL) {
  19 |             throw new Error('ITMS_BASE_URL environment variable is not configured. Aborting execution to prevent accidental production targeting.');
  20 |         }
  21 |         this.baseUrl = process.env.ITMS_BASE_URL;
  22 |         this.usernameInput = this.page.getByPlaceholder('example@gctp.in', { exact: true });
  23 |         this.passwordInput = this.page.getByPlaceholder('*******', { exact: true });
  24 |         this.loginButton = this.page.getByRole('button', { name: 'Login', exact: true });
  25 |         this.forgotPasswordButton = this.page.getByRole('button', { name: 'Forgot password ?', exact: true });
  26 |         this.passwordToggleButton = this.page.getByRole('button', { name: 'toggle password visibility', exact: true });
  27 |         this.errorMessage = this.page.getByText(messages?.invalidCredentials ?? '', { exact: true });
  28 |         this.forgotPasswordHeading = this.page.getByRole('heading', { name: messages?.resetPageHeading ?? 'Forgot Password', exact: true });
  29 |         this.dashboardHeading = messages?.dashboardHeading ?? 'INTEGRATED TRAFFIC MANAGEMENT SYSTEM';
  30 |     }
  31 | 
  32 |     async goto(): Promise<void> {
  33 |         await gotoWithRetry(this.page, this.baseUrl);
  34 |         await this.expectOnLoginPage();
  35 |     }
  36 | 
  37 |     async login(username: string, password: string): Promise<void> {
  38 |         await this.fillUsername(username);
  39 |         await this.fillPassword(password);
  40 |         await this.clickLogin();
  41 |     }
  42 | 
  43 |     async fillUsername(username: string): Promise<void> {
  44 |         await this.usernameInput.fill(username);
  45 |     }
  46 | 
  47 |     async fillPassword(password: string): Promise<void> {
  48 |         await this.passwordInput.fill(password);
  49 |     }
  50 | 
  51 |     async clickLogin(): Promise<void> {
  52 |         await this.loginButton.click();
  53 |     }
  54 | 
  55 |     async togglePasswordVisibility(): Promise<void> {
  56 |         await this.passwordToggleButton.click();
  57 |     }
  58 | 
  59 |     async clickForgotPassword(): Promise<void> {
  60 |         await this.forgotPasswordButton.click();
  61 |     }
  62 | 
  63 |     async setRememberMe(_checked: boolean): Promise<void> {
  64 |         throw new Error('Remember Me control was not identifiable on the live page.');
  65 |     }
  66 | 
  67 |     async logout(): Promise<void> {
  68 |         throw new Error('Logout control could not be verified because live authentication was rejected.');
  69 |     }
  70 | 
  71 |     getErrorMessage(): Locator {
  72 |         return this.errorMessage;
  73 |     }
  74 | 
  75 |     async expectOnLiveMaps(): Promise<void> {
  76 |         const expectedUrl = new URL('/live-maps-itms', this.baseUrl).toString();
  77 |         await expect(this.page).toHaveURL(expectedUrl);
  78 |         await expect(this.page.getByText(this.dashboardHeading, { exact: false })).toBeVisible();
  79 |     }
  80 | 
  81 |     async expectOnLoginPage(): Promise<void> {
> 82 |         await expect(this.usernameInput).toBeVisible({ timeout: 20_000 });
     |                                          ^ Error: expect(locator).toBeVisible() failed
  83 |         await expect(this.passwordInput).toBeVisible({ timeout: 20_000 });
  84 |     }
  85 | }
  86 | 
  87 | // Backward-compatible export for existing imports.
  88 | export { ITMSLoginPage as ITMSLoginpage };
  89 | 
```