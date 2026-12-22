# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_tabs_and_logs.spec.ts >> ITMS Incident Management - Tabs, Logs and Map Rendering Testing >> TC_IM_14 - Verify section links (Location, Similar Incidents, Activity Logs, Video view area) for particular incident (Visibility Check) @functional
- Location: tests\incident-management\incident_tabs_and_logs.spec.ts:5:5

# Error details

```
Test timeout of 30000ms exceeded while setting up "loginPage".
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "https://itms.gctp.in/", waiting until "domcontentloaded"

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
  18 |     options: Parameters<Page['goto']>[1] = { waitUntil: 'domcontentloaded' },
  19 |     attempts = DEFAULT_ATTEMPTS,
  20 | ): Promise<void> {
  21 |     let lastError: unknown;
  22 | 
  23 |     for (let attempt = 1; attempt <= attempts; attempt++) {
  24 |         try {
> 25 |             await page.goto(url, options);
     |                        ^ Error: page.goto: Test timeout of 30000ms exceeded.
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