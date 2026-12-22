# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_tabs_and_logs.spec.ts >> ITMS Incident Management - Tabs, Logs and Map Rendering Testing >> TC_IM_15 - Verify activity logs are being displayed for particular incident (Visibility Check) @functional
- Location: tests\incident-management\incident_tabs_and_logs.spec.ts:24:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Incidents Overview')
Expected: visible
Error: strict mode violation: getByText('Incidents Overview') resolved to 2 elements:
    1) <h6 class="MuiTypography-root MuiTypography-h6 tss-1n5l4oi-MUIDataTableToolbar-titleText css-9w5hq8">INCIDENTS OVERVIEW</h6> aka getByRole('toolbar', { name: 'Table Toolbar' }).getByText('INCIDENTS OVERVIEW')
    2) <caption class="tss-1opebqo-MUIDataTable-caption">INCIDENTS OVERVIEW</caption> aka getByRole('caption')

Call log:
  - Expect "toBeVisible" getByText('Incidents Overview') with timeout 20000ms
  - waiting for getByText('Incidents Overview')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - banner [ref=e6]:
    - generic [ref=e7]:
      - button "menu" [active] [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - img "Nature" [ref=e12]
        - generic [ref=e13]:
          - generic [ref=e14]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
          - generic [ref=e15]: ஒருங்கிணைந்த போக்குவரத்து மேலாண்மை அமைப்பு
      - generic [ref=e16]:
        - button "CHENNAI" [ref=e18] [cursor=pointer]
        - generic [ref=e25]:
          - combobox [ref=e26] [cursor=pointer]: English
          - textbox [aria-hidden]: en
        - button "incident notifications" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: "0"
        - button "theme" [ref=e31] [cursor=pointer]
        - button "account of current user" [ref=e34] [cursor=pointer]
  - generic [ref=e37]:
    - generic [ref=e38]:
      - generic [ref=e39]: INCIDENT MANAGEMENT
      - tablist [ref=e42]:
        - tab "INCIDENTS" [selected] [ref=e43] [cursor=pointer]
      - generic [ref=e45]: 22-12-2026 01:11 PM
    - generic [ref=e52]:
      - generic [ref=e55]:
        - toolbar "Table Toolbar" [ref=e56]:
          - heading [level=6] [ref=e59]: INCIDENTS OVERVIEW
          - generic [ref=e60]:
            - button "View Columns" [ref=e62] [cursor=pointer]
            - generic [ref=e65]:
              - generic [ref=e68]:
                - button "Start Date" [ref=e69] [cursor=pointer]:
                  - generic [ref=e70]:
                    - generic [ref=e71]: Start Date
                    - generic [ref=e72]: 21-12-2026
                  - textbox [ref=e77]: 2026-12-21
                - button "End Date" [ref=e78] [cursor=pointer]:
                  - generic [ref=e79]:
                    - generic [ref=e80]: End Date
                    - generic [ref=e81]: 22-12-2026
                  - textbox [ref=e86]: 2026-12-22
                - button "apply" [ref=e87] [cursor=pointer]
              - button "Filter & Search" [ref=e88] [cursor=pointer]:
                - generic [ref=e89]: "0"
              - generic "Download incidents" [ref=e92]:
                - button [ref=e93] [cursor=pointer]
        - grid "INCIDENTS OVERVIEW" [ref=e97]:
          - caption [ref=e98]: INCIDENTS OVERVIEW
          - rowgroup [ref=e99]:
            - row [ref=e100]:
              - columnheader "Sort" [ref=e101]:
                - button "Sort" [ref=e103] [cursor=pointer]:
                  - generic [ref=e104]:
                    - generic [ref=e105]: S.no
                    - generic:
                      - button
              - columnheader "Sort" [ref=e106]:
                - button "Sort" [ref=e108] [cursor=pointer]:
                  - generic [ref=e109]:
                    - generic [ref=e110]: Incident Id
                    - generic:
                      - button
              - columnheader "Sort" [ref=e111]:
                - button "Sort" [ref=e113] [cursor=pointer]:
                  - generic [ref=e114]:
                    - generic [ref=e115]: Incident Type
                    - generic:
                      - button
              - columnheader "Sort" [ref=e116]:
                - button "Sort" [ref=e118] [cursor=pointer]:
                  - generic [ref=e119]:
                    - generic [ref=e120]: Date
                    - generic:
                      - button
              - columnheader "Sort" [ref=e121]:
                - button "Sort" [ref=e123] [cursor=pointer]:
                  - generic [ref=e124]:
                    - generic [ref=e125]: Source
                    - generic:
                      - button
              - columnheader "Sort" [ref=e126]:
                - button "Sort" [ref=e128] [cursor=pointer]:
                  - generic [ref=e129]:
                    - generic [ref=e130]: Severity
                    - generic:
                      - button
              - columnheader "Sort" [ref=e131]:
                - button "Sort" [ref=e133] [cursor=pointer]:
                  - generic [ref=e134]:
                    - generic [ref=e135]: Location
                    - generic:
                      - button
              - columnheader "Sort" [ref=e136]:
                - button "Sort" [ref=e138] [cursor=pointer]:
                  - generic [ref=e139]:
                    - generic [ref=e140]: Status
                    - generic:
                      - button
              - columnheader "Sort" [ref=e141]:
                - button "Sort" [ref=e143] [cursor=pointer]:
                  - generic [ref=e144]:
                    - generic [ref=e145]: Current SOP
                    - generic:
                      - button
          - rowgroup [ref=e146]:
            - row [ref=e147]:
              - gridcell "Loading....." [ref=e148]
        - table [ref=e151]:
          - rowgroup [ref=e152]:
            - row [ref=e153]:
              - cell [ref=e154]:
                - generic [ref=e157]:
                  - paragraph [ref=e158]: 0-0 of 0
                  - generic [ref=e159]:
                    - button "Previous Page" [disabled]
                    - button "Next Page" [disabled]
      - generic [ref=e162]:
        - progressbar [ref=e163]
        - progressbar [ref=e166]
        - img "Logo" [ref=e169]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { gotoWithRetry } from '../utils/navigation';
  3  | 
  4  | const DASHBOARD_ROUTE = '/live-maps-itms';
  5  | 
  6  | export class IncidentManagementPage {
  7  |     readonly page: Page;
  8  |     readonly baseUrl: string;
  9  |     readonly menuButton: Locator;
  10 |     readonly incidentManagementMenuItem: Locator;
  11 |     readonly incidentOverviewHeading: Locator;
  12 |     readonly searchInput: Locator;
  13 |     readonly filterTableButton: Locator;
  14 |     readonly viewColumnButton: Locator;
  15 |     readonly resetButton: Locator;
  16 |     readonly closeDetailButton: Locator;
  17 |     readonly activityLogsTab: Locator;
  18 |     readonly similarIncidentsTab: Locator;
  19 |     readonly sopStepsTab: Locator;
  20 | 
  21 |     constructor(page: Page) {
  22 |         this.page = page;
  23 |         this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
  24 |         this.menuButton = page.getByRole('button', { name: /menu|navigation|toggle drawer/i }).first();
  25 |         this.incidentManagementMenuItem = page.getByRole('button', { name: 'Incident Management', exact: true }).or(page.getByText('Incident Management', { exact: true }));
  26 |         this.incidentOverviewHeading = page.getByText('Incidents Overview', { exact: false }).or(page.getByRole('heading', { name: 'Incident Management' }));
  27 |         this.searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
  28 |         this.filterTableButton = page.getByRole('button', { name: /filter table|filter/i });
  29 |         this.viewColumnButton = page.getByRole('button', { name: /view column|columns/i });
  30 |         this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
  31 |         this.closeDetailButton = page.getByRole('button', { name: 'CLOSE', exact: true }).or(page.getByRole('button', { name: 'Close', exact: true }));
  32 |         this.activityLogsTab = page.getByRole('tab', { name: 'Activity logs', exact: true }).or(page.getByText('Activity logs', { exact: true }));
  33 |         this.similarIncidentsTab = page.getByRole('tab', { name: 'Similar Incidents', exact: true }).or(page.getByText('Similar Incidents', { exact: true }));
  34 |         this.sopStepsTab = page.getByRole('tab', { name: 'SOP', exact: true }).or(page.getByText('SOP Steps', { exact: false }));
  35 |     }
  36 | 
  37 |     async goto(): Promise<void> {
  38 |         await gotoWithRetry(this.page, new URL(DASHBOARD_ROUTE, this.baseUrl).toString());
  39 |     }
  40 | 
  41 |     async navigateToIncidentManagement(): Promise<void> {
  42 |         const menuBtn = this.page.getByRole('button', { name: /menu|navigation/i }).first();
  43 |         if (await menuBtn.isVisible().catch(() => false)) {
  44 |             await menuBtn.click();
  45 |         }
  46 |         await this.page.getByText('Incident Management', { exact: true }).first().click();
  47 |     }
  48 | 
  49 |     async expectOverviewVisible(): Promise<void> {
> 50 |         await expect(this.page.getByText('Incidents Overview', { exact: false })).toBeVisible({ timeout: 20_000 });
     |                                                                                   ^ Error: expect(locator).toBeVisible() failed
  51 |     }
  52 | 
  53 |     async searchIncident(keyword: string): Promise<void> {
  54 |         const searchBtn = this.page.getByRole('button', { name: 'Search', exact: true });
  55 |         if (await searchBtn.isVisible().catch(() => false)) {
  56 |             await searchBtn.click();
  57 |         }
  58 |         await this.searchInput.fill(keyword);
  59 |         await this.page.keyboard.press('Enter');
  60 |     }
  61 | 
  62 |     async selectFirstValidIncident(): Promise<boolean> {
  63 |         const rows = this.page.getByRole('row');
  64 |         const count = await rows.count();
  65 |         for (let i = 1; i < Math.min(count, 5); i++) {
  66 |             const row = rows.nth(i);
  67 |             if (await row.isVisible().catch(() => false)) {
  68 |                 await row.click();
  69 |                 return true;
  70 |             }
  71 |         }
  72 |         const incidentCards = this.page.getByText(/INC-|ACCIDENT|CONGESTION/i);
  73 |         if (await incidentCards.first().isVisible().catch(() => false)) {
  74 |             await incidentCards.first().click();
  75 |             return true;
  76 |         }
  77 |         return false;
  78 |     }
  79 | }
  80 | 
```