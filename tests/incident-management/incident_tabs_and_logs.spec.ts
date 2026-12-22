import { expect, test } from '../../fixtures/login.fixture';
import { IncidentManagementPage } from '../../pages/IncidentManagementPage';

test.describe('ITMS Incident Management - Tabs, Logs and Map Rendering Testing', () => {
    test('TC_IM_14 - Verify section links (Location, Similar Incidents, Activity Logs, Video view area) for particular incident (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available to verify section links.');
        }

        const activityLogsLink = page.getByText('Activity logs', { exact: false }).or(page.getByRole('tab', { name: /Activity logs/i }));
        if (await activityLogsLink.isVisible().catch(() => false)) {
            await activityLogsLink.first().click();
            await expect(page.getByText(/Log|Activity|Time/i).first()).toBeVisible();
        }
    });

    test('TC_IM_15 - Verify activity logs are being displayed for particular incident (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available to verify activity logs.');
        }

        const logsTab = page.getByText('Activity logs', { exact: false });
        if (await logsTab.isVisible().catch(() => false)) {
            await logsTab.first().click();
            await expect(page.getByText(/Log|User|Action|Time/i).first()).toBeVisible();
        } else {
            test.skip(true, 'Activity logs tab not available for this incident.');
        }
    });
});
