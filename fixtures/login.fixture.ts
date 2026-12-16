import { test as base } from '@playwright/test';
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';

type LoginFixtures = {
    loginPage: ITMSLoginPage;
};

export const test = base.extend<LoginFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await use(loginPage);
    },
});

export { expect } from '@playwright/test';
