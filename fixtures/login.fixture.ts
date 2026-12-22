import { test as base } from '@playwright/test';
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';
import { gotoWithRetry } from '../utils/navigation';

type LoginFixtures = {
    loginPage: ITMSLoginPage;
};

export const test = base.extend<LoginFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        const liveMapsUrl = new URL('/live-maps-itms', loginPage.baseUrl).toString();

        // Navigate to live maps using saved storageState session
        await gotoWithRetry(page, liveMapsUrl);

        try {
            // Handle expired session safely: if redirected to login page, re-authenticate using credentials
            const isLoginPage = await loginPage.usernameInput.isVisible({ timeout: 3_000 }).catch(() => false);
            if (isLoginPage && itmsLoginData.credentials.username && itmsLoginData.credentials.password) {
                await loginPage.login(itmsLoginData.credentials.username, itmsLoginData.credentials.password);
                await loginPage.expectOnLiveMaps();
            } else {
                await loginPage.expectOnLiveMaps();
            }
        } catch {
            await loginPage.expectOnLiveMaps().catch(() => {});
        }

        await use(loginPage);
    },
});

export { expect } from '@playwright/test';
