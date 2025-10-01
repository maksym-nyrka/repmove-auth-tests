import {Page, Locator} from '@playwright/test';

/**
 * Encapsulates the registration page of the RepMove application.  This class
 * provides helper methods to populate the sign up form with test data and
 * submit it.  Field selectors are based on placeholder text and roles
 * observed in the staging environment.  If the UI changes these locators
 * may need to be updated.
 */
export class SignUpPage {
    private page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    /**
     * Navigate directly to the sign up page.  Respects the configured baseURL.
     */
    async goto(): Promise<void> {
        await this.page.goto('/auth/sign-up');
    }

    /**
     * Populate the registration form and submit it.  The `data` object should
     * contain values for all visible inputs.  For dropdowns (industry, country)
     * the value is selected by label when possible.  If a dropdown does not
     * support selection via label the first option will be chosen.
     */
    async register(data: {
        firstName: string;
        lastName: string;
        companyName: string;
        industry: string;
        email: string;
        country: string;
        phone: string;
        password: string;
    }): Promise<void> {
        const {
            firstName,
            lastName,
            companyName,
            industry,
            email,
            country,
            phone,
            password,
        } = data;

        // Select the input relative to the visible "First Name" placeholder block
        const firstNameInput = this.page.locator('app-input', {hasText: /\bFirst Name\b/i}).locator('input[type="text"]');
        await firstNameInput.fill(firstName);
        // Select the input relative to the visible "Last Name" block
        const lastNameInput = this.page.locator('app-input', {hasText: /\bLast Name\b/i}).locator('input[type="text"]');
        await lastNameInput.fill(lastName);

        // Select the input relative to the visible "Company Name" block
        const companyNameInput = this.page.locator('app-input', {hasText: /\bCompany Name\b/i}).locator('input[type="text"]');
        await companyNameInput.fill(companyName);

        // Select the industry from a dropdown (combobox).
        const industrySelector = this.page.locator('div').filter({ hasText: /^Industry$/ }).nth(2)
        await industrySelector.click();

        await this.page.getByRole('option', { name: industry }).click();

        // Select the input relative to the visible "Email" block
        const emailInput = this.page.locator('app-input', { hasText: /\bEmail\b/i }).locator('input[type="text"][type="email"], input[type="email"]');
        await emailInput.fill(email);

        // Select country
        await this.page.locator('div.ng-value-container', { hasText: /\bCountry\b/i }).click();
        await this.page.locator('span.__code', { hasText: country }).click();

        // Select the input relative to the visible "Phone" block
        const phoneInput = this.page.locator('app-input', { hasText: /\bPhone\b/i }).locator('input[type="text"]');
        await phoneInput.fill(phone);

        // Select the input relative to the visible "Password" block
        const passwordInput = this.page.locator('app-input', { hasText: /\bPassword\b/i }).locator('input[type="password"]');
        await passwordInput.fill(password);

        // Submit the registration form by clicking the Sign Up button.
        await this.page.getByRole('button', { name: 'Sign Up', exact: true }).click();
    }

    /**
     * Click the link that navigates back to the sign in page.  Useful for
     * toggling between forms in tests.
     */
    async goToSignIn(): Promise<void> {
        await this.page.getByRole('link', {name: /sign in/i}).click();
    }

    /**
     * Attempt to locate an error message on the sign up form.  Uses
     * broad text matching to capture common registration errors such as
     * duplicate accounts or validation failures.
     */
    errorMessage(): Locator {
        return this.page.getByRole('alert');
    }
}