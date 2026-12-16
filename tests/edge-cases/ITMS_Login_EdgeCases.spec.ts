import { test, expect } from '../../fixtures/login.fixture';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Corner and Edge Case Testing', () => {
    test('ITMS-LOGIN-EDGE-01 - Extreme input lengths (boundary value analysis) @edge', async ({ loginPage }) => {
        try {
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.edgeCases.longUsername);
            await loginPage.fillPassword(itmsLoginData.edgeCases.longPassword);
            await expect(loginPage.usernameInput).toBeVisible();
            await expect(loginPage.passwordInput).toBeVisible();
        } catch (error) {
            throw new Error(`Failed extreme input lengths edge case test: ${error}`);
        }
    });

    test('ITMS-LOGIN-EDGE-02 - Leading and trailing whitespace padding @edge', async ({ loginPage }) => {
        try {
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.edgeCases.paddedUsername);
            await loginPage.fillPassword(itmsLoginData.edgeCases.paddedPassword);
            await loginPage.clickLogin();
            await loginPage.expectOnLoginPage();
        } catch (error) {
            throw new Error(`Failed whitespace padding edge case test: ${error}`);
        }
    });

    test('ITMS-LOGIN-EDGE-03 - Unicode and emoji input handling @edge', async ({ loginPage }) => {
        try {
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.edgeCases.unicodeInput);
            await loginPage.fillPassword(itmsLoginData.edgeCases.emojiInput);
            await loginPage.clickLogin();
            await loginPage.expectOnLoginPage();
        } catch (error) {
            throw new Error(`Failed unicode and emoji input edge case test: ${error}`);
        }
    });

    test('ITMS-LOGIN-EDGE-04 - Rapid multiple login button clicks (debouncing) @edge', async ({ loginPage }) => {
        try {
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername('user@gctp.in');
            await loginPage.fillPassword('Password123!');
            await Promise.all([
                loginPage.clickLogin(),
                loginPage.clickLogin(),
                loginPage.clickLogin(),
            ]);
            await loginPage.expectOnLoginPage();
        } catch (error) {
            throw new Error(`Failed rapid multiple login clicks edge case test: ${error}`);
        }
    });
});
