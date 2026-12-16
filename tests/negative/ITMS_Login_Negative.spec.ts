import { test, expect } from '../../fixtures/login.fixture';
import { itmsLoginData } from '../../test-data/itms-login.data';

test.describe('ITMS Login Negative Testing', () => {
    for (const malformedUsername of itmsLoginData.negative.malformedUsernames) {
        test(`ITMS-LOGIN-NEG-01 - Login with malformed username: "${malformedUsername}" @negative`, async ({ loginPage }) => {
            try {
                await loginPage.expectOnLoginPage();
                await loginPage.login(malformedUsername, 'ValidPassword123!');
                await loginPage.expectOnLoginPage();
            } catch (error) {
                throw new Error(`Failed negative malformed username test for "${malformedUsername}": ${error}`);
            }
        });
    }

    for (const shortPassword of itmsLoginData.negative.shortPasswords) {
        test(`ITMS-LOGIN-NEG-02 - Login with weak/short password: "${shortPassword}" @negative`, async ({ loginPage }) => {
            try {
                await loginPage.expectOnLoginPage();
                await loginPage.login(itmsLoginData.credentials.username || 'user@gctp.in', shortPassword);
                await loginPage.expectOnLoginPage();
            } catch (error) {
                throw new Error(`Failed negative short password test: ${error}`);
            }
        });
    }
});
