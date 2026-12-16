import { test } from '@playwright/test';
import { DashboardFunctionalitiesPage } from '../../pages/DashboardFunctionalitiesPage';

const storageState = process.env.ITMS_STORAGE_STATE;

test.use({ storageState });

test.describe('Dashboard functionalities', () => {
    test('verifies notifications, preferences, search, date range, and dashboard tabs', async ({ page }) => {
        test.setTimeout(180_000);
        test.skip(!storageState, 'Set ITMS_STORAGE_STATE to an authenticated Playwright storage-state file to run dashboard checks.');

        const dashboard = new DashboardFunctionalitiesPage(page);

        try {
            await dashboard.goto();
            await dashboard.verifyNotificationSettings();
            await dashboard.verifyThemeAndLanguageControls();
            await dashboard.verifyAccountMenu();
            await dashboard.verifyDateRangePicker();
            await dashboard.verifySearchControls();
            await dashboard.verifyDashboardTabs();
        } catch (error) {
            console.error('Dashboard functionality test failed.', error);
            throw error;
        }
    });
});
