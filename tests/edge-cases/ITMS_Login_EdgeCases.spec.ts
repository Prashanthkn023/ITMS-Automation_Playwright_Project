import { expect, test } from '@playwright/test';
import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Corner and Edge Case Testing', () => {
    test.describe('ITMS-LOGIN-EDGE-01 Timeout Configuration', () => {
        test.describe.configure({ timeout: 60_000 });

        test('ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge', async ({ page }) => {
            const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
            try {
                await loginPage.goto();
                await loginPage.expectOnLoginPage();
                await loginPage.fillUsername(itmsLoginData.edgeCases.longUsername);
                await loginPage.fillPassword(itmsLoginData.edgeCases.longPassword);
                await expect(loginPage.usernameInput).toBeVisible();
                await expect(loginPage.passwordInput).toBeVisible();
            } catch (error) {
                throw new Error(`Failed extreme input lengths edge case test: ${error}`);
            }
        });
    });

    test('ITMS-LOGIN-EDGE-02 - Leading and trailing whitespace padding @edge', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        try {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.edgeCases.paddedUsername);
            await loginPage.fillPassword(itmsLoginData.edgeCases.paddedPassword);
            await loginPage.clickLogin();
            await loginPage.expectOnLoginPage();
        } catch (error) {
            throw new Error(`Failed whitespace padding edge case test: ${error}`);
        }
    });

    test('ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        try {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.edgeCases.unicodeInput);
            await loginPage.fillPassword(itmsLoginData.edgeCases.emojiInput);
            await loginPage.clickLogin();
            await loginPage.expectOnLoginPage();
        } catch (error) {
            throw new Error(`Failed unicode and emoji input edge case test: ${error}`);
        }
    });

    test('ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        try {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
            await loginPage.fillPassword(itmsLoginData.testCredentials.invalidCredentials.password);
            await Promise.all([
                loginPage.clickLogin(),
                loginPage.clickLogin(),
                loginPage.clickLogin(),
            ]);
            await expect(loginPage.usernameInput).toBeVisible();
            await expect(loginPage.passwordInput).toBeVisible();
        } catch (error) {
            throw new Error(`Failed rapid multiple login clicks edge case test: ${error}`);
        }
    });
});
