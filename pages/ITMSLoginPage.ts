import { expect, Locator, Page } from '@playwright/test';
import { gotoWithRetry } from '../utils/navigation';

export class ITMSLoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly forgotPasswordButton: Locator;
    readonly passwordToggleButton: Locator;
    readonly errorMessage: Locator;
    readonly forgotPasswordHeading: Locator;
    readonly baseUrl: string;
    readonly dashboardHeading: string;

    constructor(page: Page, messages?: { invalidCredentials: string; resetPageHeading: string; dashboardHeading?: string }) {
        this.page = page;
        if (!process.env.ITMS_BASE_URL) {
            throw new Error('ITMS_BASE_URL environment variable is not configured. Aborting execution to prevent accidental production targeting.');
        }
        this.baseUrl = process.env.ITMS_BASE_URL;
        this.usernameInput = this.page.getByPlaceholder('example@gctp.in', { exact: true }).or(this.page.locator('input[type="text"], input[type="email"]').first());
        this.passwordInput = this.page.getByPlaceholder('*******', { exact: true }).or(this.page.locator('input[type="password"]')).first();
        this.loginButton = this.page.getByRole('button', { name: 'Login', exact: true });
        this.forgotPasswordButton = this.page.getByRole('button', { name: 'Forgot password ?', exact: true });
        this.passwordToggleButton = this.page.getByRole('button', { name: 'toggle password visibility', exact: true });
        this.errorMessage = this.page.getByText(messages?.invalidCredentials ?? '', { exact: true });
        this.forgotPasswordHeading = this.page.getByRole('heading', { name: messages?.resetPageHeading ?? 'Forgot Password', exact: true });
        this.dashboardHeading = messages?.dashboardHeading ?? 'INTEGRATED TRAFFIC MANAGEMENT SYSTEM';
    }

    async goto(): Promise<void> {
        await gotoWithRetry(this.page, this.baseUrl);
        await this.expectOnLoginPage();
    }

    async login(username: string, password: string): Promise<void> {
        await this.fillUsername(username);
        await this.fillPassword(password);
        await this.clickLogin();
    }

    async fillUsername(username: string): Promise<void> {
        await this.usernameInput.fill(username);
    }

    async fillPassword(password: string): Promise<void> {
        await this.passwordInput.fill(password);
    }

    async clickLogin(): Promise<void> {
        await expect(this.loginButton).toBeVisible();
        await expect(this.loginButton).toBeEnabled();
        await this.loginButton.click();
    }

    async togglePasswordVisibility(): Promise<void> {
        await this.passwordToggleButton.click();
    }

    async clickForgotPassword(): Promise<void> {
        await this.forgotPasswordButton.click();
    }

    async setRememberMe(_checked: boolean): Promise<void> {
        throw new Error('Remember Me control was not identifiable on the live page.');
    }

    async logout(): Promise<void> {
        throw new Error('Logout control could not be verified because live authentication was rejected.');
    }

    getErrorMessage(): Locator {
        return this.errorMessage;
    }

    async expectOnLiveMaps(): Promise<void> {
        // dashboardHeading "INTEGRATED TRAFFIC MANAGEMENT SYSTEM" is also on the login page.
        // We need a more specific check to ensure we are logged in.
        await expect(this.page.getByText(this.dashboardHeading, { exact: false })).toBeVisible();

        // Ensure we are NOT on the login page by checking that the login button is hidden
        // and some dashboard-only element (like the main canvas or menu) is likely to be present.
        await expect(this.loginButton).toBeHidden();
    }

    async expectOnLoginPage(): Promise<void> {
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();
    }
}

// Backward-compatible export for existing imports.
export { ITMSLoginPage as ITMSLoginpage };
