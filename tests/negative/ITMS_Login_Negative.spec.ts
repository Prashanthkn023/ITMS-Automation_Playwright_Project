import { test, expect } from '@playwright/test';
import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Negative Testing', () => {
    for (const malformedUsername of itmsLoginData.negative.malformedUsernames) {
        test(`ITMS-LOGIN-NEG-01 - Login with malformed username: "${malformedUsername}" @negative`, async ({ page }) => {
            test.setTimeout(60_000);
            const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
            try {
                await loginPage.goto();
                await loginPage.expectOnLoginPage();
                await loginPage.usernameInput.waitFor({ state: 'visible' });
                await loginPage.login(malformedUsername, itmsLoginData.testCredentials.blankUsername.password);
                await loginPage.expectOnLoginPage();
            } catch (error) {
                throw new Error(`Failed negative malformed username test for "${malformedUsername}": ${error}`);
            }
        });
    }

    for (const shortPassword of itmsLoginData.negative.shortPasswords) {
        test(`ITMS-LOGIN-NEG-02 - Login with weak/short password: "${shortPassword}" @negative`, async ({ page }) => {
            test.setTimeout(60_000);
            const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
            try {
                await loginPage.goto();
                await loginPage.expectOnLoginPage();
                await loginPage.usernameInput.waitFor({ state: 'visible' });
                await loginPage.login(itmsLoginData.testCredentials.invalidCredentials.username, shortPassword);
                await loginPage.expectOnLoginPage();
            } catch (error) {
                throw new Error(`Failed negative short password test: ${error}`);
            }
        });
    }
});
