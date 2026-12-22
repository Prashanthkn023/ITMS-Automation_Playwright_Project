# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_tabs_and_logs.spec.ts >> ITMS Incident Management - Tabs, Logs and Map Rendering Testing >> TC_IM_15 - Verify activity logs are being displayed for particular incident (Visibility Check) @functional
- Location: tests\incident-management\incident_tabs_and_logs.spec.ts:24:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByText('Incident Management', { exact: true }).first()
    - locator resolved to <span class="MuiTypography-root MuiTypography-body1 MuiListItemText-primary css-tr34f4">Incident Management</span>
  - attempting click action
    - waiting for element to be visible, enabled and stable
  - element was detached from the DOM, retrying

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e8]:
    - paragraph [ref=e12]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
    - generic [ref=e13]:
      - textbox [ref=e20]:
        - /placeholder: example@gctp.in
      - generic [ref=e23]:
        - textbox [ref=e27]:
          - /placeholder: "*******"
        - button [ref=e29] [cursor=pointer]
      - button [ref=e33] [cursor=pointer]: Login
      - button [ref=e35] [cursor=pointer]: Forgot password ?
    - generic [ref=e36]:
      - button [ref=e40]:
        - link [ref=e41] [cursor=pointer]:
          - /url: /contactUs
          - text: Contact US
      - button [ref=e43]:
        - link [ref=e44] [cursor=pointer]:
          - /url: /privacyPolicy
          - text: Privacy Policy
  - dialog "Session expired" [ref=e47]:
    - heading "Session expired" [level=2] [ref=e48]
    - paragraph [ref=e50]: Your session has expired for security reasons. Please log in again to continue.
    - button "LOGIN" [ref=e52] [cursor=pointer]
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
> 46 |         await this.page.getByText('Incident Management', { exact: true }).first().click();
     |                                                                                   ^ Error: locator.click: Test timeout of 60000ms exceeded.
  47 |     }
  48 | 
  49 |     async expectOverviewVisible(): Promise<void> {
  50 |         await expect(this.page.getByText('Incidents Overview', { exact: false })).toBeVisible({ timeout: 20_000 });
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