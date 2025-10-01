import { Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Encapsulates the login page of the RepMove application.
 * All selectors and actions for the sign in form live here to keep tests
 * organised and resilient to UI changes.  Consumers of this class should
 * navigate to the sign‑in route before instantiating or using it.
 */
export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get emailField(): Locator {
    return this.page.locator('input[type="email"]');
  }

  private get passwordField(): Locator {
    return this.page.locator('input[type="password"]');
  }

  /**
   * Navigate directly to the sign in page.  Respects the configured baseURL.
   */
  async goto(): Promise<void> {
    await this.page.goto('/auth/sign-in');
  }

  /**
   * Fill the email input on the sign in form.
  */
  async enterEmail(email: string): Promise<void> {
    await this.emailField.fill(email);
  }

  /**
   * Fill the password input on the sign in form.
  */
  async enterPassword(password: string): Promise<void> {
    await this.passwordField.fill(password);
  }

  /**
   * Click the primary sign in button.
  */
  async clickSignIn(): Promise<void> {
    await this.clickButton('Sign In');
  }

  /**
   * Convenience method to log in with a given email and password.  Calls
   * `enterEmail`, `enterPassword` and `clickSignIn` in sequence.
   */
  async login(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickSignIn();
  }

  /**
   * Click the “Sign Up Now” link beneath the login form.  This will
   * navigate to the registration screen.
  */
  async goToSignUp(): Promise<void> {
    await this.clickButton('Sign Up Now');
  }

  /**
   * Assert the login form shows the expected error message.
   */
  async expectErrorMessage(expectedText: string): Promise<void> {
    await this.expectAlertMessage(expectedText);
  }

  /**
   * Assert that the user is still on the sign in route.
   */
  async expectOnSignInPage(options?: { timeout?: number }): Promise<void> {
    await this.expectUrlMatches(/\/auth\/sign\-in/, options);
  }

  /**
   * Assert that the user has navigated away from the sign in route.
   */
  async expectNotOnSignInPage(options?: { timeout?: number }): Promise<void> {
    await this.expectUrlDoesNotMatch(/\/auth\/sign\-in/, options);
  }
}
