import { Page } from '@playwright/test';

const TRANSIENT_NETWORK_ERROR =
    /ERR_NETWORK_CHANGED|ERR_INTERNET_DISCONNECTED|ERR_CONNECTION_RESET|ERR_CONNECTION_CLOSED|ERR_CONNECTION_ABORTED|ERR_NETWORK_IO_SUSPENDED|ERR_NAME_NOT_RESOLVED|ERR_TIMED_OUT|ERR_CONNECTION_TIMED_OUT|TimeoutError|net::ERR_/;

const DEFAULT_ATTEMPTS = 4;
const RETRY_DELAY_MS = 3_000;

/**
 * Opens a page and retries when the machine briefly loses or switches its
 * network. Chromium aborts the navigation immediately with errors such as
 * net::ERR_NETWORK_CHANGED, so a single goto fails the whole test even though
 * the connection comes back a moment later.
 */
export async function gotoWithRetry(
    page: Page,
    url: string,
    options: Parameters<Page['goto']>[1] = { waitUntil: 'domcontentloaded', timeout: 60_000 },
    attempts = DEFAULT_ATTEMPTS,
): Promise<void> {
    let lastError: unknown;

    for (let attempt = 1; attempt <= attempts; attempt++) {
        try {
            await page.goto(url, options);
            return;
        } catch (error) {
            lastError = error;
            const message = error instanceof Error ? error.message : String(error);
            const retryable = TRANSIENT_NETWORK_ERROR.test(message);
            if (!retryable || attempt === attempts) {
                throw error;
            }
            await page.waitForTimeout(RETRY_DELAY_MS);
        }
    }

    throw lastError;
}
