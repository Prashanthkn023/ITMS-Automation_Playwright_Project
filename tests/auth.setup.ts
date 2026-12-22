import { test } from '@playwright/test';
const setup = test;
import { ITMSLoginPage } from '../pages/ITMSLoginPage';
import { itmsLoginData } from '../test-data/itms-login.data';
import fs from 'fs';
import path from 'path';

const authFile = path.resolve(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
    test.setTimeout(90_000);
    const envPath = path.resolve(__dirname, '../.env');
    if (fs.existsSync(envPath) && !process.env.ITMS_USERNAME) {
        process.loadEnvFile(envPath);
    }
    const username = process.env.ITMS_USERNAME || itmsLoginData.credentials.username;
    const password = process.env.ITMS_PASSWORD || itmsLoginData.credentials.password;

    if (!username || !password) {
        throw new Error('ITMS_USERNAME and ITMS_PASSWORD must be configured in environment for authentication setup.');
    }

    const loginPage = new ITMSLoginPage(page, itmsLoginData.messages);
    await loginPage.goto();
    await loginPage.login(username, password);
    await loginPage.expectOnLiveMaps();

    const authDir = path.dirname(authFile);
    if (!fs.existsSync(authDir)) {
        fs.mkdirSync(authDir, { recursive: true });
    }

    await page.context().storageState({ path: authFile });
});
