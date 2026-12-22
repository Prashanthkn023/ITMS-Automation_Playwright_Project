# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth.setup.ts >> authenticate
- Location: tests\auth.setup.ts:10:1

# Error details

```
TimeoutError: page.goto: Timeout 60000ms exceeded.
Call log:
  - navigating to "https://itms.gctp.in/", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- generic [ref=e8]:
  - paragraph [ref=e11]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
  - generic [ref=e12]:
    - textbox "example@gctp.in" [ref=e19]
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
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | const TRANSIENT_NETWORK_ERROR =
  4  |     /ERR_NETWORK_CHANGED|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION_RESET|ERR_CONNECTION_CLOSED|ERR_CONNECTION_ABORTED|ERR_NETWORK_IO_SUSPENDED|ERR_NAME_NOT_RESOLVED|ERR_TIMED_OUT|ERR_CONNECTION_TIMED_OUT|TimeoutError|net::ERR_/;
  5  | 
  6  | const DEFAULT_ATTEMPTS = 4;
  7  | const RETRY_DELAY_MS = 3_000;
  8  | 
  9  | /**
  10 |  * Opens a page and retries when the machine briefly loses or switches its
  11 |  * network. Chromium aborts the navigation immediately with errors such as
  12 |  * net::ERR_NETWORK_CHANGED, so a single goto fails the whole test even though
  13 |  * the connection comes back a moment later.
  14 |  */
  15 | export async function gotoWithRetry(
  16 |     page: Page,
  17 |     url: string,
  18 |     options: Parameters<Page['goto']>[1] = { waitUntil: 'domcontentloaded', timeout: 60_000 },
  19 |     attempts = DEFAULT_ATTEMPTS,
  20 | ): Promise<void> {
  21 |     let lastError: unknown;
  22 | 
  23 |     for (let attempt = 1; attempt <= attempts; attempt++) {
  24 |         try {
> 25 |             await page.goto(url, options);
     |                        ^ TimeoutError: page.goto: Timeout 60000ms exceeded.
  26 |             return;
  27 |         } catch (error) {
  28 |             lastError = error;
  29 |             const message = error instanceof Error ? error.message : String(error);
  30 |             const retryable = TRANSIENT_NETWORK_ERROR.test(message);
  31 |             if (!retryable || attempt === attempts) {
  32 |                 throw error;
  33 |             }
  34 |             await page.waitForTimeout(RETRY_DELAY_MS);
  35 |         }
  36 |     }
  37 | 
  38 |     throw lastError;
  39 | }
  40 | 
```