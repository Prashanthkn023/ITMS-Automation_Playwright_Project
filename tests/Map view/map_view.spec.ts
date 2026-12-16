import { test } from '@playwright/test';
import { MapViewPage } from '../../pages/MapViewPage';

const storageState = process.env.ITMS_STORAGE_STATE;

test.use({ storageState });

test.describe('ITMS map view', () => {
    test('loads the map and verifies map controls, layers, and legend', async ({ page }) => {
        test.setTimeout(120_000);
        test.skip(!storageState, 'Set ITMS_STORAGE_STATE to an authenticated Playwright storage-state file to run map checks.');
        const mapViewPage = new MapViewPage(page);

        try {
            await mapViewPage.goto();
            await mapViewPage.expectLoaded();
            await mapViewPage.verifyMapControls();
            await mapViewPage.verifyLayerToggles();
            await mapViewPage.verifyLegend();
        } catch (error) {
            console.error('Map view test failed.', error);
            throw error;
        }
    });
});
