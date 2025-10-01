import { Page, Locator } from '@playwright/test';

/**
 * Encapsulates the login page of the RepMove application.
 * All selectors and actions for the sign in form live here to keep tests
 * organised and resilient to UI changes.  Consumers of this class should
 * navigate to the sign‑in route before instantiating or using it.
 */
export class LoginPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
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
    await this.page.getByPlaceholder('Email').fill(email);
  }

  /**
   * Fill the password input on the sign in form.
   */
  async enterPassword(password: string): Promise<void> {
    await this.page.getByPlaceholder('Password').fill(password);
  }

  /**
   * Click the primary sign in button.
   */
  async clickSignIn(): Promise<void> {
    // Use case‑insensitive regex to locate the Sign In button by its accessible name.
    await this.page.getByRole('button', { name: /sign in/i }).click();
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
    await this.page.getByRole('link', { name: /sign up now/i }).click();
  }

  /**
   * Attempt to locate an error message on the login form.  This uses a
   * broad selector that matches common keywords (invalid, error, required).
   * The selector may need adjustment if the application’s wording changes.
   */
  errorMessage(): Locator {
    return this.page.locator('text=/invalid|error|required/i');
  }
}