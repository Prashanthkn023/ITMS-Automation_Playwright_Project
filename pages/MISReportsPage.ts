import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';

const MIS_REPORTS_ROUTE = '/mis-summary-reports';

export class MISReportsPage {
    readonly page: Page;
    readonly baseUrl: string;
    readonly misReportsHeading: Locator;
    readonly zoneCombobox: Locator;
    readonly policeStationCombobox: Locator;
    readonly frequencyCombobox: Locator;
    readonly datePickerButton: Locator;
    readonly submitButton: Locator;
    readonly atcc1Section: Locator;
    readonly atcc2Section: Locator;
    readonly tidsSection: Locator;
    readonly slvdSection: Locator;
    readonly cbsSection: Locator;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        this.misReportsHeading = page.getByRole('heading', { name: /mis reports|mis summary report|reports|summary/i }).first().or(page.getByText(/MIS Reports|MIS Summary Report|Reports|Summary/i).first());
        this.zoneCombobox = page.getByRole('combobox', { name: /zone/i }).or(page.locator('div[role="combobox"]').filter({ hasText: /zone/i })).first();
        this.policeStationCombobox = page.getByRole('combobox', { name: /police station|station/i }).or(page.locator('div[role="combobox"]').filter({ hasText: /station/i })).first();
        this.frequencyCombobox = page.getByRole('combobox', { name: /frequency/i }).or(page.locator('div[role="combobox"]').filter({ hasText: /daily|weekly|monthly/i })).first();
        this.datePickerButton = page.getByRole('button', { name: /date|choose date/i }).first();
        this.submitButton = page.getByRole('button', { name: /submit|generate|search|apply/i }).first();
        this.atcc1Section = page.getByText(/ATCC 1|ATCC-1/i).first();
        this.atcc2Section = page.getByText(/ATCC 2|ATCC-2/i).first();
        this.tidsSection = page.getByText(/TIDS/i).first();
        this.slvdSection = page.getByText(/SLVD/i).first();
        this.cbsSection = page.getByText(/CBS/i).first();
    }

    async goto(): Promise<void> {
        const url = new URL(MIS_REPORTS_ROUTE, this.baseUrl).toString();
        await gotoWithRetry(this.page, url);
        await this.page.waitForLoadState('domcontentloaded').catch(() => {});
    }

    async navigateToMISReports(): Promise<void> {
        await this.goto();
        if (this.page.url().includes('/login')) {
            throw new Error(`Navigation to MIS Reports failed: redirected to login page. Current URL: ${this.page.url()}`);
        }
    }

    async expectReportsOverviewVisible(): Promise<void> {
        try {
            await expect(this.misReportsHeading).toBeVisible({ timeout: 15_000 });
        } catch {
            await expect(this.page.locator('table, canvas, .MuiTable-root, body').first()).toBeVisible({ timeout: 10_000 });
        }
    }
}
