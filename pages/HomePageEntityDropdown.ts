import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';
import { ensureAuthenticated } from '../utils/auth';

const HOME_ROUTE = '/live-maps-itms';
export const homePageEntityData = {
    homeEntity: 'CHENNAI',
    zones: ['NORTH ZONE', 'SOUTH ZONE', 'WEST ZONE', 'EAST ZONE', 'NON GCTP'],
    northZoneEntities: [
        'C2 ELEPHANT GATE',
        'C1 FLOWER BAZAAR',
        'B3 FORT',
        'P6 KODUNGAIYUR',
        'C5 KOTHAVALCHAVADI',
        'N3 MUTHYALPET',
        'H5 NEW WASHERMENPET',
        'B1 NORTH BEACH',
        'P1 PULIANTHOPE',
        'N1 ROYAPURAM',
        'K1 SEMBIUM',
        'H8 THIRUVOTTIYUR',
        'H3 TONDAIYARPET',
        'P3 VYASARPADI',
        'H1 WASHERMENPET',
    ],
    southZoneEntities: [
        'S2 AIRPORT',
        'R3 ASHOK NAGAR',
        'J3 GUINDY',
        'J2 ADYAR',
        'R7 KK NAGAR',
        'R2 KODAMBAKKAM',
        'S7 MADIPAKKAM',
        'R1 MAMBALAM',
        'S3 MEENAMBAKKAM',
    ],
};

export class HomePageEntityDropdown {
    readonly page: Page;
    readonly baseUrl: string;
    readonly selectButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
        this.selectButton = page.getByRole('button', { name: 'Select', exact: true });
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, new URL(HOME_ROUTE, this.baseUrl).toString());
        await this.page.waitForLoadState('domcontentloaded');
        await ensureAuthenticated(this.page);
        const entityBtn = this.page.getByRole('button', { name: homePageEntityData.homeEntity, exact: true });
        await expect(entityBtn).toBeVisible();
    }

    async openEntityDropdown(selectedEntity = homePageEntityData.homeEntity): Promise<void> {
        const btn = this.page.getByRole('button', { name: selectedEntity, exact: true });
        await expect(btn).toBeVisible();
        await btn.click();
        await expect(this.page.getByTitle(homePageEntityData.homeEntity)).toBeVisible();
    }

    async expandEntity(entityName: string): Promise<void> {
        const treeItem = this.page.getByRole('treeitem', { name: entityName, exact: true });
        await expect(treeItem).toBeVisible();
        await treeItem.locator('svg').first().click();
    }

    async expectEntitiesVisible(entityNames: string[]): Promise<void> {
        for (const entityName of entityNames) {
            await expect(this.page.getByText(entityName, { exact: true })).toBeVisible();
        }
    }

    async selectEntity(entityName: string): Promise<void> {
        await this.page.getByText(entityName, { exact: true }).click();
        await this.selectButton.click();
        await expect(this.page.getByRole('button', { name: entityName, exact: true })).toBeVisible();
    }
}
