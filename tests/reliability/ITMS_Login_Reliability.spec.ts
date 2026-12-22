import { expect, test } from '@playwright/test';
import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Reliability Testing', () => {
    test('ITMS-LOGIN-R01 - Repeated failed login attempts @reliability', async ({ page }) => {
        const baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        const productionHost = new URL(baseUrl).hostname === 'itms.gctp.in';
        test.skip(productionHost || process.env.ALLOW_ACTIVE_TESTS !== 'true', 'Repeated failure test requires non-production environment and ALLOW_ACTIVE_TESTS=true.');
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        for (let i = 0; i < 3; i++) {
            await loginPage.login(itmsLoginData.testCredentials.invalidCredentials.username, itmsLoginData.testCredentials.invalidCredentials.password);
            await expect(loginPage.getErrorMessage()).toBeVisible();
        }
    });

    test('ITMS-LOGIN-R02 - Account lockout after configured failures @reliability', async () => {
        test.skip(true, 'Skipped: account lockout policy testing requires dedicated non-production test accounts and environment setup.');
    });

    test('ITMS-LOGIN-R03 - Session expiry while logged in @reliability', async () => {
        test.skip(true, 'Skipped: session expiry testing requires an active authenticated session and environment token lifecycle controls.');
    });

    test('ITMS-LOGIN-R04 - Network request abortion/interception during login flow @reliability', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.expectOnLoginPage();
        try {
            await page.route('**/api/**', route => route.abort());
            await loginPage.fillUsername(itmsLoginData.credentials.username);
            await loginPage.fillPassword(itmsLoginData.credentials.password);
            await loginPage.clickLogin();
            await expect(loginPage.usernameInput).toBeVisible();
        } finally {
            await page.unroute('**/api/**');
        }
    });

    test('ITMS-LOGIN-R05 - Concurrent login from two browsers @reliability', async ({ browser }) => {
        test.setTimeout(60_000);
        test.skip(!itmsLoginData.credentials.username || !itmsLoginData.credentials.password, 'Skipped: concurrent login flow requires configured non-production credentials.');
        const context1 = await browser.newContext();
        const context2 = await browser.newContext();
        const page1 = await context1.newPage();
        const page2 = await context2.newPage();

        const loginPage1 = new ITMSLoginPage(page1, itmsLoginData.messages);
        const loginPage2 = new ITMSLoginPage(page2, itmsLoginData.messages);

        await Promise.all([
            loginPage1.goto(),
            loginPage2.goto(),
        ]);

        await Promise.all([
            loginPage1.expectOnLoginPage(),
            loginPage2.expectOnLoginPage(),
        ]);

        await Promise.all([
            loginPage1.login(itmsLoginData.credentials.username, itmsLoginData.credentials.password),
            loginPage2.login(itmsLoginData.credentials.username, itmsLoginData.credentials.password),
        ]);

        await context1.close();
        await context2.close();
    });

    test('ITMS-LOGIN-R06 - Multiple rapid Login clicks @reliability', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await loginPage.expectOnLoginPage();
        await loginPage.fillUsername(itmsLoginData.testCredentials.invalidCredentials.username);
        await loginPage.fillPassword(itmsLoginData.testCredentials.invalidCredentials.password);
        await expect(loginPage.loginButton).toBeVisible();
        await Promise.all([
            loginPage.clickLogin(),
            loginPage.clickLogin(),
        ]);
        await expect(loginPage.usernameInput).toBeVisible();
    });

    test('ITMS-LOGIN-R07 - Network interruption during login @reliability', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await loginPage.goto();
        await page.context().setOffline(true);
        await loginPage.fillUsername(itmsLoginData.credentials.username);
        await loginPage.fillPassword(itmsLoginData.credentials.password);
        await loginPage.clickLogin();
        await page.context().setOffline(false);
        await page.reload({ waitUntil: 'domcontentloaded' });
        await loginPage.expectOnLoginPage();
    });

    test('ITMS-LOGIN-R08 - Login page/server unavailable @reliability', async ({ page }) => {
        const baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        await page.route(baseUrl, route => route.fulfill({
            status: 503,
            contentType: 'text/html',
            body: '<h1>503 Service Unavailable</h1>',
        }));
        const response = await page.goto(baseUrl);
        expect(response).not.toBeNull();
        if (response) {
            expect(response.status()).toBe(503);
        }
        await page.unroute(baseUrl);
    });
});
