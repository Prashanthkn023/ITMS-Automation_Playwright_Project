import { expect, test } from '../../fixtures/login.fixture';
import { IncidentManagementPage } from '../../pages/IncidentManagementPage';

test.describe('ITMS Incident Management - Detailed View Testing', () => {
    test('TC_IM_04 - Verify the detailed view of particular incident is showing (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available in production grid to test details.');
        }

        await expect(page.getByText(/Location|Incident ID|Created Date|Status/i).first()).toBeVisible();
    });

    test('TC_IM_07 - Verify the steps of particular incident in Detailed view are reflecting same as used defined in SOP configuration (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available to verify SOP steps.');
        }

        const sopTab = page.getByRole('tab', { name: /SOP/i }).or(page.getByText('SOP', { exact: false }));
        if (await sopTab.isVisible().catch(() => false)) {
            await sopTab.click();
            await expect(page.getByText(/Step|SOP|Action/i).first()).toBeVisible();
        } else {
            await expect(page.getByText(/Step|Action/i).first()).toBeVisible();
        }
    });

    test('TC_IM_18 - Verify the status is being captured for every incident in incident management page (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available to verify status.');
        }

        await expect(page.getByText(/Status|Active|Closed|Pending|Assigned|Unassigned/i).first()).toBeVisible();
    });

    test('TC_IM_21 - Verify the reference pre-defined steps are included for the incident (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const selected = await imPage.selectFirstValidIncident();
        if (!selected) {
            test.skip(true, 'No existing incident records available to verify pre-defined steps.');
        }

        await expect(page.getByText(/Step|Action|Procedure/i).first()).toBeVisible();
    });
});
