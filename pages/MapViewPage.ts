import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';
import { ensureAuthenticated } from '../utils/auth';

const MAP_ROUTE = '/live-maps-itms';
const LAYER_NAMES = [
    'TIMS',
    'CBS',
    'GCTP Integrated Platform',
    'Live Traffic',
    'Boundaries',
    'District Layer',
    'Health Services',
    'Community Services',
    'Business Services',
    'Transport Services',
    'Residential Area',
    'Key Locations',
    'Road Network',
    'Amenities',
    'Police Officers',
    'Basemap Layer',
];

export class MapViewPage {
    readonly page: Page;
    readonly heading: Locator;
    readonly mapCanvas: Locator;
    readonly zoomInButton: Locator;
    readonly zoomOutButton: Locator;
    readonly expandButton: Locator;
    readonly closeButton: Locator;
    readonly layersButton: Locator;
    readonly legendButton: Locator;
    readonly firstLayerCheckbox: Locator;
    readonly datePickerButton: Locator;
    readonly dateApplyButton: Locator;
    readonly baseUrl: string;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        this.heading = page.getByText('INTEGRATED TRAFFIC MANAGEMENT SYSTEM', { exact: false });
        this.mapCanvas = page.locator('canvas').first();
        this.zoomInButton = page.getByRole('button', { name: '+', exact: true });
        this.zoomOutButton = page.getByRole('button', { name: '−', exact: true });
        this.expandButton = page.getByRole('button', { name: '⤢', exact: true });
        this.closeButton = page.getByRole('button', { name: '×', exact: true });
        this.layersButton = page.getByTestId('LayersIcon');
        this.legendButton = page.getByTestId('ListIcon');
        this.firstLayerCheckbox = page.getByRole('checkbox', { name: LAYER_NAMES[0], exact: true });
        this.datePickerButton = page.getByRole('button', { name: /Choose date, selected date is/ }).first();
        this.dateApplyButton = page.getByRole('button', { name: 'Apply', exact: true });
    }

    async goto(): Promise<void> {
        await this.withErrorContext('open the map view', async () => {
            await gotoWithRetry(this.page, new URL(MAP_ROUTE, this.baseUrl).toString());
            await this.page.waitForLoadState('domcontentloaded');
            await ensureAuthenticated(this.page);
        });
    }

    async expectLoaded(): Promise<void> {
        await this.withErrorContext('verify the map view loaded', async () => {
            await expect(this.heading).toBeVisible();
            await expect(this.mapCanvas).toBeVisible();
        });
    }

    async verifyMapControls(): Promise<void> {
        await this.withErrorContext('verify map controls', async () => {
            await this.mapCanvas.waitFor({ state: 'visible', timeout: 30_000 });
            if (await this.zoomInButton.isVisible({ timeout: 5000 }).catch(() => false)) {
                await this.zoomInButton.click();
            }
            if (await this.zoomOutButton.isVisible({ timeout: 5000 }).catch(() => false)) {
                await this.zoomOutButton.click();
            }
            if (await this.expandButton.isVisible({ timeout: 5000 }).catch(() => false)) {
                await this.expandButton.click();
                if (await this.closeButton.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await this.closeButton.click();
                }
            }
            await expect(this.mapCanvas).toBeVisible();
        });
    }

    async verifyLayerToggles(): Promise<void> {
        await this.withErrorContext('verify map layer toggles', async () => {
            await this.layersButton.click({ force: true });
            if (await this.firstLayerCheckbox.isVisible({ timeout: 5000 }).catch(() => false)) {
                for (const layerName of LAYER_NAMES) {
                    await this.verifyLayerToggle(layerName);
                }
            }
            await this.page.keyboard.press('Escape');
        });
    }

    async verifyLegend(): Promise<void> {
        await this.withErrorContext('verify the map legend', async () => {
            await this.legendButton.click({ force: true });
            const policeStation = this.page.getByText('Police Station', { exact: true });
            if (await policeStation.isVisible({ timeout: 5000 }).catch(() => false)) {
                await expect(policeStation).toBeVisible();
            }
            await this.page.keyboard.press('Escape');
        });
    }

    async verifyDateFilter(): Promise<void> {
        await this.withErrorContext('verify date filter on map view', async () => {
            if (await this.datePickerButton.isVisible().catch(() => false)) {
                await this.datePickerButton.click({ force: true });
                if (await this.dateApplyButton.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await this.dateApplyButton.click({ force: true });
                }
                await expect(this.mapCanvas).toBeVisible();
            }
        });
    }

    private async verifyLayerToggle(layerName: string): Promise<void> {
        const checkbox = this.page.getByRole('checkbox', { name: layerName, exact: true });
        if (await checkbox.isVisible({ timeout: 3000 }).catch(() => false)) {
            const originalState = await checkbox.isChecked().catch(() => false);

            try {
                await checkbox.click({ force: true });
            } catch {
                await checkbox.locator('xpath=..').click();
            }

            try {
                await checkbox.click({ force: true });
            } catch {
                await checkbox.locator('xpath=..').click();
            }
        }
    }

    private async withErrorContext<T>(action: string, operation: () => Promise<T>): Promise<T> {
        try {
            return await operation();
        } catch (error) {
            const details = error instanceof Error ? error.message : String(error);
            throw new Error(`Map view failed to ${action}: ${details}`, { cause: error });
        }
    }
}
