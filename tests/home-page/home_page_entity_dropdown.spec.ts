import { test } from '@playwright/test';
import { HomePageEntityDropdown, homePageEntityData } from '../../pages/HomePageEntityDropdown';

const storageState = process.env.ITMS_STORAGE_STATE;

test.use({ storageState });

test.describe('Home page entity dropdown', () => {
    test('shows entity hierarchy and allows selecting a zone or home entity', async ({ page }) => {
        test.setTimeout(120_000);
        test.skip(!storageState, 'Set ITMS_STORAGE_STATE to an authenticated Playwright storage-state file to run entity checks.');

        const entityDropdown = new HomePageEntityDropdown(page);

        try {
            await entityDropdown.goto();
            await entityDropdown.openEntityDropdown();
            await entityDropdown.expandEntity(homePageEntityData.homeEntity);
            await entityDropdown.expectEntitiesVisible(homePageEntityData.zones);

            await entityDropdown.expandEntity('NORTH ZONE');
            await entityDropdown.expectEntitiesVisible(['NORTH ZONE', ...homePageEntityData.northZoneEntities]);

            await entityDropdown.expandEntity('SOUTH ZONE');
            await entityDropdown.expectEntitiesVisible(['SOUTH ZONE', ...homePageEntityData.southZoneEntities]);

            await entityDropdown.expandEntity('WEST ZONE');
            await entityDropdown.expandEntity('EAST ZONE');
            await entityDropdown.expandEntity('NON GCTP');
            await entityDropdown.expectEntitiesVisible(['CHENNAI PORT', 'OUTSIDE GCTP']);

            await entityDropdown.selectEntity('J2 ADYAR');
            await entityDropdown.openEntityDropdown('J2 ADYAR');
            await entityDropdown.selectEntity('SOUTH ZONE');
            await entityDropdown.openEntityDropdown('SOUTH ZONE');
            await entityDropdown.selectEntity(homePageEntityData.homeEntity);
        } catch (error) {
            console.error('Home page entity dropdown test failed.', error);
            throw error;
        }
    });
});
