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
        this.incidentOverviewHeading = page.getByRole('heading', { name: /incidents overview/i }).first().or(page.locator('h4, h5, h6').filter({ hasText: /incidents overview/i }).first());
        this.searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
        this.filterTableButton = page.getByRole('button', { name: 'Filter & Search', exact: true }).or(page.locator('.incident-list-filter-btn')).first();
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
        const url = new URL('/incident-management', this.baseUrl).toString();
        await gotoWithRetry(this.page, url);
        await this.page.waitForLoadState('domcontentloaded');

        // Verify authentication state and URL redirection
        if (this.page.url().includes('/login')) {
            throw new Error(`Navigation to Incident Management failed: redirected to login page. Current URL: ${this.page.url()}`);
        }

        await this.expectOverviewVisible();
    }

    async expectOverviewVisible(): Promise<void> {
        await expect(this.incidentOverviewHeading).toBeVisible();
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
        try {
            await this.page.waitForSelector('tr, [role="row"], .incident-card, .MuiTableRow-root', { timeout: 15_000 });
        } catch {}

        const rows = this.page.getByRole('row');
        for (let attempt = 0; attempt < 3; attempt++) {
            const count = await rows.count();
            for (let i = 1; i < Math.min(count, 10); i++) {
                const row = rows.nth(i);
                try {
                    if (await row.isVisible({ timeout: 2000 })) {
                        await row.scrollIntoViewIfNeeded();
                        await row.click();
                        return true;
                    }
                } catch {}
            }
            await this.page.waitForTimeout(1000);
        }

        const incidentCards = this.page.getByText(/INC-|ACCIDENT|CONGESTION|VEHICLE|TRAFFIC/i);
        try {
            if (await incidentCards.first().isVisible({ timeout: 5000 })) {
                await incidentCards.first().scrollIntoViewIfNeeded();
                await incidentCards.first().click();
                return true;
            }
        } catch {}
        return false;
    }
}
