import type { Page } from '@playwright/test';
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';

export async function ensureAuthenticated(page: Page): Promise<void> {
    const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
    const sessionExpiredDialog = page.getByRole('dialog', { name: 'Session expired' })
        .or(page.getByText('Session expired', { exact: true }));

    if (await sessionExpiredDialog.isVisible({ timeout: 5_000 }).catch(() => false)) {
        const loginButton = page.getByRole('button', { name: 'LOGIN', exact: true });
        await loginButton.click({ timeout: 10_000 });
    }

    const loginRequired = page.url().includes('/login')
        || await loginPage.loginButton.isVisible({ timeout: 3_000 }).catch(() => false);

    if (!loginRequired) {
        return;
    }

    const username = process.env.ITMS_USERNAME || itmsLoginData.credentials.username;
    const password = process.env.ITMS_PASSWORD || itmsLoginData.credentials.password;
    if (!username || !password) {
        throw new Error('ITMS_USERNAME and ITMS_PASSWORD must be configured to recover an expired ITMS session.');
    }

    await loginPage.login(username, password);
    await loginPage.expectOnLiveMaps();
}
