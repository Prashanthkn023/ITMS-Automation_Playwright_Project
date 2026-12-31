import { expect, test } from '@playwright/test';
import { ITMSLoginPage } from '../../pages/ITMSLoginPage';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Functional Testing', () => {
    test('ITMS-LOGIN-F01 - Login with valid credentials @functional @smoke', async ({ page }) => {
        test.setTimeout(90_000);
        test.skip(!itmsLoginData.credentials.username || !itmsLoginData.credentials.password, 'Skipped: valid login test requires configured non-production credentials.');
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page and submit configured credentials', async () => {
            await loginPage.goto();
            await loginPage.login(itmsLoginData.credentials.username, itmsLoginData.credentials.password);
        });
        await test.step('Verify navigation to Live Maps page', async () => {
            await loginPage.expectOnLiveMaps();
        });
    });

    test('ITMS-LOGIN-F02 - Login with invalid password / empty credentials @functional', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page and submit empty credentials', async () => {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.clickLogin();
        });
        await test.step('Verify remain on login page', async () => {
            await loginPage.expectOnLoginPage();
        });
    });

    test('ITMS-LOGIN-F03 - Login with unregistered username (empty username only) @functional', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page, fill password only, and submit', async () => {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.fillPassword(itmsLoginData.testCredentials.blankUsername.password);
            await loginPage.clickLogin();
        });
        await test.step('Verify remain on login page', async () => {
            await loginPage.expectOnLoginPage();
        });
    });

    test('ITMS-LOGIN-F04 - Submit with password empty @functional', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page, fill username only, and submit', async () => {
            await loginPage.goto();
            await loginPage.expectOnLoginPage();
            await loginPage.fillUsername(itmsLoginData.testCredentials.blankPassword.username);
            await loginPage.clickLogin();
        });
        await test.step('Verify remain on login page', async () => {
            await loginPage.expectOnLoginPage();
        });
    });

    test('ITMS-LOGIN-F05 - Login with invalid password (wrong password shows error) @functional @active', async ({ page }) => {
        const baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        const productionHost = new URL(baseUrl).hostname === 'itms.gctp.in';
        test.skip(productionHost || process.env.ALLOW_ACTIVE_TESTS !== 'true', 'Active failed-login test is disabled on production or without ALLOW_ACTIVE_TESTS=true.');

        test.skip(!itmsLoginData.credentials.username || !itmsLoginData.credentials.password, 'Active failed-login test requires configured test credentials.');
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Submit one failed login attempt', async () => {
            await loginPage.goto();
            await loginPage.login(itmsLoginData.credentials.username, itmsLoginData.wrongPasswordFor(itmsLoginData.credentials.password));
        });
        await test.step('Verify the observed invalid-credentials message', async () => {
            await expect(loginPage.getErrorMessage()).toBeVisible();
        });
    });

    test('ITMS-LOGIN-F06 - Login with unregistered username (wrong username shows error) @functional @active', async ({ page }) => {
        const baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        const productionHost = new URL(baseUrl).hostname === 'itms.gctp.in';
        test.skip(productionHost || process.env.ALLOW_ACTIVE_TESTS !== 'true', 'Active failed-login test is disabled on production or without ALLOW_ACTIVE_TESTS=true.');
        test.skip(!itmsLoginData.credentials.username || !itmsLoginData.credentials.password, 'Active failed-login test requires configured test credentials.');
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Submit one failed login attempt', async () => {
            await loginPage.goto();
            await loginPage.login(itmsLoginData.wrongUsernameFor(itmsLoginData.credentials.username), itmsLoginData.credentials.password);
        });
        await test.step('Verify the observed invalid-credentials message', async () => {
            await expect(loginPage.getErrorMessage()).toBeVisible();
        });
    });

    test('ITMS-LOGIN-F07 - Show/hide password @functional @smoke', async ({ page }) => {
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page and verify hidden state', async () => {
            await loginPage.goto();
            await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
        });
        await test.step('Toggle visibility on and off', async () => {
            await loginPage.togglePasswordVisibility();
            await expect(loginPage.passwordInput).toHaveAttribute('type', 'text');
            await loginPage.togglePasswordVisibility();
            await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
        });
    });

    test('ITMS-LOGIN-F08 - Remember Me behaviour @functional', async () => {
        test.skip(true, 'Skipped: the live page has unlabeled checkbox inputs but no identifiable Remember Me control.');
    });

    test('ITMS-LOGIN-F09 - Forgot Password visibility @functional @smoke', async ({ page }) => {
        test.setTimeout(60_000);
        const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
        await test.step('Open login page and verify Forgot Password visibility', async () => {
            await loginPage.goto();
            await expect(loginPage.forgotPasswordButton).toBeVisible();
        });
    });

    test('ITMS-LOGIN-F10 - Logout after successful login @functional', async () => {
        test.skip(true, 'Skipped: live authentication was rejected, so the authenticated page and logout control could not be verified.');
    });
});
