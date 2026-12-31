import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';
import { ensureAuthenticated } from '../utils/auth';

const DASHBOARD_ROUTE = '/live-maps-itms';

export class DashboardFunctionalitiesPage {
    readonly page: Page;
    readonly baseUrl: string;
    readonly notificationsButton: Locator;
    readonly notificationMenu: Locator;
    readonly themeButton: Locator;
    readonly englishLanguage: Locator;
    readonly accountButton: Locator;
    readonly datePickerButton: Locator;
    readonly dateApplyButton: Locator;
    readonly searchButton: Locator;
    readonly searchInput: Locator;
    readonly searchTypeCombobox: Locator;
    readonly liveMonitoringTab: Locator;
    readonly itmsTab: Locator;
    readonly mapCanvas: Locator;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        this.notificationsButton = page.getByRole('button', { name: 'incident notifications', exact: true });
        this.notificationMenu = page.getByRole('menu');
        this.themeButton = page.getByRole('button', { name: 'theme', exact: true });
        this.englishLanguage = page.getByText('English', { exact: true });
        this.accountButton = page.getByRole('button', { name: 'account of current user', exact: true });
        this.datePickerButton = page.getByRole('button', { name: /Choose date, selected date is/ }).first();
        this.dateApplyButton = page.getByRole('button', { name: 'Apply', exact: true });
        this.searchButton = page.getByTestId('SearchIcon');
        this.searchInput = page.getByRole('textbox', { name: 'Search', exact: true });
        this.searchTypeCombobox = page.getByRole('combobox', { name: 'Item Type Device Id' });
        this.liveMonitoringTab = page.getByRole('tab', { name: 'LIVE MONITORING', exact: true });
        this.itmsTab = page.getByRole('tab', { name: 'ITMS', exact: true });
        this.mapCanvas = page.locator('canvas').first();
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, new URL(DASHBOARD_ROUTE, this.baseUrl).toString());
        await this.page.waitForLoadState('domcontentloaded');
        await ensureAuthenticated(this.page);
    }

    async verifyNotificationSettings(): Promise<void> {
        await this.notificationsButton.click({ timeout: 15_000 });
        await expect(this.notificationMenu.locator('label').filter({ hasText: 'Sound Alerts' })).toBeVisible();
        await expect(this.notificationMenu.getByText('Popup Notifications')).toBeVisible();

        await this.toggleAndRestore(this.page.getByRole('checkbox', { name: 'Popup Notifications' }));
        await this.toggleAndRestore(this.page.getByRole('checkbox', { name: 'Sound Alerts' }));
        await expect(this.notificationMenu.getByText(/CONGESTION|ATCS|ICCC|Notification|Clear/i).first()).toBeVisible({ timeout: 10_000 });

        await this.verifyMuteControlsRestoreState();
        await this.page.keyboard.press('Escape');
        await expect(this.notificationMenu).toBeHidden();
    }

    async verifyThemeAndLanguageControls(): Promise<void> {
        await this.themeButton.click();
        await expect(this.mapCanvas).toBeVisible();
        await this.themeButton.click();
        await expect(this.mapCanvas).toBeVisible();

        await expect(this.englishLanguage).toBeVisible();
        await this.englishLanguage.click();
        await expect(this.page.getByRole('option', { name: 'English', exact: true })).toBeVisible();
        await expect(this.page.getByRole('option', { name: 'தமிழ்', exact: true })).toBeVisible();
        await this.page.keyboard.press('Escape');
    }

    async verifyAccountMenu(): Promise<void> {
        await this.accountButton.click();
        await expect(this.page.getByRole('menu')).toBeVisible();
        await this.page.keyboard.press('Escape');
        await expect(this.page.getByRole('menu')).toBeHidden();
    }

    async verifyDateRangePicker(): Promise<void> {
        await this.datePickerButton.click();
        await expect(this.dateApplyButton).toBeVisible();
        await this.dateApplyButton.click();
        await expect(this.datePickerButton).toBeVisible();
    }

    async verifySearchControls(): Promise<void> {
        await this.searchButton.click();
        await expect(this.searchInput).toBeVisible();

        await this.searchTypeCombobox.click();
        await expect(this.page.getByRole('option', { name: 'Device Id', exact: true })).toBeVisible();
        await expect(this.page.getByRole('option', { name: 'Vehicle Number', exact: true })).toBeVisible();
        await this.page.keyboard.press('Escape');

        await this.page.getByTestId('CancelIcon').click();
        await expect(this.searchInput).toBeHidden();
    }

    async verifyDashboardTabs(): Promise<void> {
        await this.liveMonitoringTab.click();
        await expect(this.mapCanvas).toBeVisible();
        await expect(this.page.getByText('ATCS Junctions', { exact: true })).toBeVisible();

        await this.itmsTab.click();
        await expect(this.mapCanvas).toBeVisible();
    }

    private async toggleAndRestore(checkbox: Locator): Promise<void> {
        await checkbox.waitFor({ state: 'visible', timeout: 15_000 });
        const originalState = await checkbox.isChecked().catch(() => false);

        try {
            if (await checkbox.isChecked() !== !originalState) {
                await checkbox.click({ force: false });
            }
        } catch {
            await checkbox.locator('xpath=..').click();
        }

        try {
            if (await checkbox.isChecked() !== originalState) {
                await checkbox.click({ force: false });
            }
        } catch {
            await checkbox.locator('xpath=..').click();
        }
    }

    private async verifyMuteControlsRestoreState(): Promise<void> {
        const muteButton = this.page.getByRole('button', { name: 'Mute All Notifications', exact: true });
        const unmuteButton = this.page.getByRole('button', { name: 'Unmute All Notifications', exact: true });

        if (await muteButton.isVisible()) {
            await muteButton.click();
            await expect(unmuteButton).toBeVisible();
            await unmuteButton.click();
            await expect(muteButton).toBeVisible();
            return;
        }

        await expect(unmuteButton).toBeVisible();
        await unmuteButton.click();
        await expect(muteButton).toBeVisible();
        await muteButton.click();
        await expect(unmuteButton).toBeVisible();
    }
}
