import { test as base } from '@playwright/test';
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';

type LoginFixtures = {
    loginPage: ITMSLoginPage;
};

export const test = base.extend<LoginFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        const username = itmsLoginData.credentials.username;
        const password = itmsLoginData.credentials.password;

        await loginPage.goto();

        try {
            const isLoginPage = await loginPage.usernameInput.isVisible({ timeout: 5_000 }).catch(() => false);
            if (isLoginPage && username && password) {
                await loginPage.login(username, password);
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
