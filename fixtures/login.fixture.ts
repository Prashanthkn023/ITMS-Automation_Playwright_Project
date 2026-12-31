import { test as base } from '@playwright/test';
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';
import { gotoWithRetry } from '../utils/navigation';
import { ensureAuthenticated } from '../utils/auth';

type LoginFixtures = {
    loginPage: ITMSLoginPage;
};

export const test = base.extend<LoginFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        const liveMapsUrl = new URL('/live-maps-itms', loginPage.baseUrl).toString();

        await gotoWithRetry(page, liveMapsUrl);
        await page.waitForLoadState('domcontentloaded');
        await ensureAuthenticated(page);

        await use(loginPage);
    },
});

export { expect } from '@playwright/test';
