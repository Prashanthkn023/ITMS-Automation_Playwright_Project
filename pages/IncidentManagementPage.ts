import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';

const DASHBOARD_ROUTE = '/live-maps-itms';

export class IncidentManagementPage {
    readonly page: Page;
    readonly baseUrl: string;
    readonly menuButton: Locator;
    readonly incidentManagementMenuItem: Locator;
    readonly incidentOverviewHeading: Locator;
    readonly searchInput: Locator;
    readonly filterTableButton: Locator;
    readonly viewColumnButton: Locator;
    readonly resetButton: Locator;
    readonly closeDetailButton: Locator;
    readonly activityLogsTab: Locator;
    readonly similarIncidentsTab: Locator;
    readonly sopStepsTab: Locator;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        this.menuButton = page.getByRole('button', { name: /menu|navigation|toggle drawer/i }).first();
        this.incidentManagementMenuItem = page.getByRole('button', { name: 'Incident Management', exact: true }).or(page.getByText('Incident Management', { exact: true }));
        this.incidentOverviewHeading = page.getByText('Incidents Overview', { exact: false }).or(page.getByRole('heading', { name: 'Incident Management' }));
        this.searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
        this.filterTableButton = page.getByRole('button', { name: /filter table|filter/i });
        this.viewColumnButton = page.getByRole('button', { name: /view column|columns/i });
        this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
        this.closeDetailButton = page.getByRole('button', { name: 'CLOSE', exact: true }).or(page.getByRole('button', { name: 'Close', exact: true }));
        this.activityLogsTab = page.getByRole('tab', { name: 'Activity logs', exact: true }).or(page.getByText('Activity logs', { exact: true }));
        this.similarIncidentsTab = page.getByRole('tab', { name: 'Similar Incidents', exact: true }).or(page.getByText('Similar Incidents', { exact: true }));
        this.sopStepsTab = page.getByRole('tab', { name: 'SOP', exact: true }).or(page.getByText('SOP Steps', { exact: false }));
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, new URL(DASHBOARD_ROUTE, this.baseUrl).toString());
    }

    async navigateToIncidentManagement(): Promise<void> {
        const menuBtn = this.page.getByRole('button', { name: /menu|navigation/i }).first();
        if (await menuBtn.isVisible().catch(() => false)) {
            await menuBtn.click();
        }
        await this.page.getByText('Incident Management', { exact: true }).first().click();
    }

    async expectOverviewVisible(): Promise<void> {
        await expect(this.page.getByText('Incidents Overview', { exact: false })).toBeVisible({ timeout: 20_000 });
    }

    async searchIncident(keyword: string): Promise<void> {
        const searchBtn = this.page.getByRole('button', { name: 'Search', exact: true });
        if (await searchBtn.isVisible().catch(() => false)) {
            await searchBtn.click();
        }
        await this.searchInput.fill(keyword);
        await this.page.keyboard.press('Enter');
    }

    async selectFirstValidIncident(): Promise<boolean> {
        const rows = this.page.getByRole('row');
        const count = await rows.count();
        for (let i = 1; i < Math.min(count, 5); i++) {
            const row = rows.nth(i);
            if (await row.isVisible().catch(() => false)) {
                await row.click();
                return true;
            }
        }
        const incidentCards = this.page.getByText(/INC-|ACCIDENT|CONGESTION/i);
        if (await incidentCards.first().isVisible().catch(() => false)) {
            await incidentCards.first().click();
            return true;
        }
        return false;
    }
}
