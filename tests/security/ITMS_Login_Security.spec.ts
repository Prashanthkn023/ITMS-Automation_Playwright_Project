import { expect, test } from '@playwright/test';
import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Security Testing', () => {
    test('ITMS-LOGIN-S01 - SQL injection payload handling in username @security', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.fillUsername(itmsLoginData.securityPayloads.sqlInjection);
        await loginPage.fillPassword(itmsLoginData.testCredentials.blankUsername.password);
        await loginPage.clickLogin();
        await loginPage.expectOnLoginPage();
        await expect(loginPage.usernameInput).toHaveValue(itmsLoginData.securityPayloads.sqlInjection);
    });

    test('ITMS-LOGIN-S02 - SQL injection payload handling in password @security', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
        await loginPage.fillPassword(itmsLoginData.securityPayloads.sqlInjection);
        await loginPage.clickLogin();
        await loginPage.expectOnLoginPage();
        await expect(loginPage.passwordInput).toHaveValue(itmsLoginData.securityPayloads.sqlInjection);
    });

    test('ITMS-LOGIN-S03 - XSS payload handling in username @security', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.fillUsername(itmsLoginData.securityPayloads.xss);
        await loginPage.fillPassword(itmsLoginData.testCredentials.blankUsername.password);
        await loginPage.clickLogin();
        await loginPage.expectOnLoginPage();
        await expect(loginPage.usernameInput).toHaveValue(itmsLoginData.securityPayloads.xss);
    });

    test('ITMS-LOGIN-S04 - XSS payload handling in password @security', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
        await loginPage.fillPassword(itmsLoginData.securityPayloads.xss);
        await loginPage.clickLogin();
        await loginPage.expectOnLoginPage();
        // Verify application sanitizes or handles XSS payload safely in password input
        await expect(loginPage.passwordInput).toHaveValue(itmsLoginData.securityPayloads.sanitizedXss);
    });

    test('ITMS-LOGIN-S05 - HTTPS enforcement @security', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        const url = page.url();
        expect(url.startsWith('https://')).toBe(true);
    });

    test('ITMS-LOGIN-S06 - Username enumeration through error messages @security', async () => {
        test.skip(true, 'Skipped: error message uniformity requires backend comparative analysis.');
    });

    test('ITMS-LOGIN-S07 - CSRF protection on login request @security', async () => {
        test.skip(true, 'Skipped: request-level CSRF token validation requires backend inspection.');
    });

    test('ITMS-LOGIN-S08 - Session cookie HttpOnly attribute @security', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        const cookies = await page.context().cookies();
        const sessionCookies = cookies.filter(c =>
            c.name.toLowerCase().includes('session') ||
            c.name.toLowerCase().includes('token') ||
            c.name.toLowerCase().includes('auth')
        );
        test.skip(sessionCookies.length === 0, 'Skipped: Session cookie inspection requires an active authenticated session.');
        for (const cookie of sessionCookies) {
            expect(cookie.httpOnly).toBe(true);
        }
    });

    test('ITMS-LOGIN-S09 - Session cookie Secure and SameSite attributes @security', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        const cookies = await page.context().cookies();
        const sessionCookies = cookies.filter(c =>
            c.name.toLowerCase().includes('session') ||
            c.name.toLowerCase().includes('token') ||
            c.name.toLowerCase().includes('auth')
        );
        test.skip(sessionCookies.length === 0, 'Skipped: Session cookie inspection requires an active authenticated session.');
        for (const cookie of sessionCookies) {
            expect(cookie.secure).toBe(true);
            expect(cookie.sameSite).toBeDefined();
        }
    });

    test('ITMS-LOGIN-S10 - Session fixation/session ID rotation @security', async () => {
        test.skip(true, 'Skipped: session rotation verification requires successful authenticated session tokens.');
    });
});
