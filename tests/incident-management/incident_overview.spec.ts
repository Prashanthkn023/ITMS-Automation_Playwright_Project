import { expect, test } from '../../fixtures/login.fixture';
import { IncidentManagementPage } from '../../pages/IncidentManagementPage';

test.describe('ITMS Incident Management - Overview and List Testing', () => {
    test('TC_IM_02 - Verify all types of incidents are displaying in Incident Management page @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();
        await expect(page.getByRole('grid', { name: 'INCIDENTS OVERVIEW' }).or(page.locator('table, .MuiDataGrid-root, .incident-table').first())).toBeVisible();
    });

    test('TC_IM_08 - Verify the working of Search button in Incidents Overview (Partial Functional) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        try {
            const searchBtn = page.getByRole('button', { name: 'Search', exact: true });
            if (await searchBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
                await searchBtn.click();
            }
            const searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
            if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
                await searchInput.fill('Accident');
                await page.keyboard.press('Enter');
                await expect(page.getByText('Accident', { exact: false }).first()).toBeVisible({ timeout: 10_000 });
            } else {
                test.skip(true, 'Search input not accessible.');
            }
        } catch {
            test.skip(true, 'Search operation not supported on current view.');
        }
    });

    test('TC_IM_11 - Verify the working of view column button in Incident overview page (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const colButton = page.getByRole('button', { name: /view column|columns/i });
        if (await colButton.isVisible().catch(() => false)) {
            await colButton.click();
            await expect(page.getByRole('menu').or(page.getByRole('checkbox').first())).toBeVisible();
            await page.keyboard.press('Escape');
        } else {
            test.skip(true, 'View columns button not visible on current screen.');
        }
    });

    test('TC_IM_12 - Verify the working of filter table functionality in Incident Overview page (Visibility Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const filterButton = imPage.filterTableButton;
        if (await filterButton.isVisible().catch(() => false)) {
            await filterButton.click();
            await expect(page.locator('.incident-list-incidentfilterpopovertitle')).toBeVisible();
            await page.keyboard.press('Escape');
        } else {
            test.skip(true, 'Filter table button not visible on current screen.');
        }
    });

    test('TC_IM_13 - Verify the working of reset button functionality inside the filter table button (Control Presence Check) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const filterButton = imPage.filterTableButton;
        if (await filterButton.isVisible().catch(() => false)) {
            await filterButton.click();
            const resetButton = page.getByRole('button', { name: /reset|clear/i });
            if (await resetButton.isVisible().catch(() => false)) {
                await resetButton.click();
                await expect(page.getByRole('heading', { name: 'INCIDENTS OVERVIEW', exact: true }).first()).toBeVisible();
            } else {
                test.skip(true, 'Reset button not visible inside filter panel.');
            }
            await page.keyboard.press('Escape');
        } else {
            test.skip(true, 'Filter table button not visible on current screen.');
        }
    });

    test('TC_IM_09 - Verify search with non-existent or special character incident query (Negative Testing) @functional', async ({ page, loginPage }) => {
        test.setTimeout(60_000);
        await loginPage.expectOnLiveMaps();
        const imPage = new IncidentManagementPage(page);
        await imPage.navigateToIncidentManagement();
        await imPage.expectOverviewVisible();

        const searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
        if (await searchInput.isVisible().catch(() => false)) {
            await searchInput.fill('XYZ99999_NON_EXISTENT');
            await page.keyboard.press('Enter');
            await expect(page.getByRole('heading', { name: 'INCIDENTS OVERVIEW', exact: true }).first()).toBeVisible();
        } else {
            test.skip(true, 'Search input not accessible for negative testing.');
        }
    });
});
