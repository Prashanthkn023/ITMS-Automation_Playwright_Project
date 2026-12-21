import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';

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
    }

    async goto(): Promise<void> {
        await this.withErrorContext('open the map view', async () => {
            await gotoWithRetry(this.page, new URL(MAP_ROUTE, this.baseUrl).toString());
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
            await this.zoomInButton.click();
            await this.zoomOutButton.click();
            await this.expandButton.click();
            await expect(this.closeButton).toBeVisible();
            await this.closeButton.click();
            await expect(this.mapCanvas).toBeVisible();
        });
    }

    async verifyLayerToggles(): Promise<void> {
        await this.withErrorContext('verify map layer toggles', async () => {
            await this.layersButton.click();
            await expect(this.firstLayerCheckbox).toBeVisible();

            for (const layerName of LAYER_NAMES) {
                await this.verifyLayerToggle(layerName);
            }

            await this.page.keyboard.press('Escape');
            await expect(this.firstLayerCheckbox).toBeHidden();
        });
    }

    async verifyLegend(): Promise<void> {
        await this.withErrorContext('verify the map legend', async () => {
            await this.legendButton.click();
            await expect(this.page.getByText('Police Station', { exact: true })).toBeVisible();
            await expect(this.page.getByText(/IncidentUnAssigned IncidentAssigned Incident/)).toBeVisible();
            await expect(this.page.getByText(/Not CommissionedOnlineOffline/)).toBeVisible();
            await expect(this.page.getByText('Fast SlowPolice', { exact: true })).toBeVisible();
            await this.page.keyboard.press('Escape');
        });
    }

    private async verifyLayerToggle(layerName: string): Promise<void> {
        const checkbox = this.page.getByRole('checkbox', { name: layerName, exact: true });
        const originalState = await checkbox.isChecked();

        try {
            await checkbox.setChecked(!originalState);
            await expect(checkbox).toBeChecked({ checked: !originalState });
        } finally {
            await checkbox.setChecked(originalState);
            await expect(checkbox).toBeChecked({ checked: originalState });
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
