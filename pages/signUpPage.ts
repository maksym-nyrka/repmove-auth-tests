import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Encapsulates the registration page of the RepMove application.  This class
 * provides helper methods to populate the sign up form with test data and
 * submit it.  Field selectors are based on placeholder text and roles
 * observed in the staging environment.  If the UI changes these locators
 * may need to be updated.
 */
export interface SignUpDetails {
  firstName: string;
  lastName: string;
  companyName: string;
  industry: string;
  email: string;
  country: string;
  phone: string;
  password: string;
}

export class SignUpPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get firstNameInput(): Locator {
    return this.appInput('First Name');
  }

  private get lastNameInput(): Locator {
    return this.appInput('Last Name');
  }

  private get companyNameInput(): Locator {
    return this.appInput('Company Name');
  }

  private get emailInput(): Locator {
    return this.appInput('Email');
  }

  private get phoneInput(): Locator {
    return this.appInput('Phone');
  }

  private get passwordInput(): Locator {
    return this.appInput('Password');
  }

  private get industryTrigger(): Locator {
    return this.page.locator('div').filter({ hasText: /^Industry$/ }).nth(2);
  }

  private get countryTrigger(): Locator {
    return this.page.locator('div.ng-value-container', { hasText: /\bCountry\b/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/auth/sign-up');
  }

  async register(details: SignUpDetails): Promise<void> {
    const { firstName, lastName, companyName, industry, email, country, phone, password } = details;

    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.companyNameInput.fill(companyName);

    await this.industryTrigger.click();
    await this.page.getByRole('option', { name: industry }).click();

    await this.emailInput.fill(email);

    await this.countryTrigger.click();
    await this.page.locator('span.__code', { hasText: country }).click();

    await this.phoneInput.fill(phone);
    await this.passwordInput.fill(password);

    await this.clickButton('Sign Up');
  }

  /**
   * Assert the sign up form shows the expected error message.
   */
  async expectErrorMessage(expectedText: string): Promise<void> {
    await this.expectAlertMessage(expectedText);
  }

  /**
   * Assert that the user is still on the sign up route.
   */
  async expectOnSignUpPage(options?: { timeout?: number }): Promise<void> {
    await this.expectUrlMatches(/\/auth\/sign\-up/, options);
  }

  /**
   * Assert that the user has navigated away from the sign up route.
   */
  async expectNotOnSignUpPage(options?: { timeout?: number }): Promise<void> {
    await this.expectUrlDoesNotMatch(/\/auth\/sign\-up/, options);
  }
}
