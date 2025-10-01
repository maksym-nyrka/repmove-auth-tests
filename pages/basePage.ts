import { expect, Locator, Page } from '@playwright/test';

/**
 * Provides shared helpers for all page objects so interactions stay
 * consistent and easy to update when the UI changes.
 */
export abstract class BasePage {
  protected readonly page: Page;

  protected constructor(page: Page) {
    this.page = page;
  }

  /**
   * Returns an input field rendered inside an `app-input` wrapper that matches
   * the supplied label. Most RepMove forms use this structure.
   */
  protected appInput(label: string | RegExp): Locator {
    const matcher = typeof label === 'string' ? new RegExp(`\\b${label}\\b`, 'i') : label;
    return this.page.locator('app-input', { hasText: matcher }).locator('input');
  }

  /**
   * Locates an alert banner on the page. Forms surface validation errors via
   * ARIA alerts, so this helper keeps the lookup in one place.
   */
  protected alertBanner(): Locator {
    return this.page.getByRole('alert');
  }

  /**
   * Clicks a button by its accessible name. Most primary actions use buttons
   * with descriptive labels, so this helper reduces repetition.
   */
  protected async clickButton(name: string): Promise<void> {
    await this.page.getByRole('button', { name, exact: true }).click();
  }

  /**
   * Assert that the alert banner is visible and matches the expected text.
   */
  protected async expectAlertMessage(expectedText: string): Promise<void> {
    const alert = this.alertBanner();
    await expect(alert).toBeVisible();
    await expect(alert).toHaveText(expectedText);
  }

  /**
   * Assert that the current URL matches the given pattern.
   */
  protected async expectUrlMatches(matcher: RegExp | string, options?: { timeout?: number }): Promise<void> {
    await expect(this.page).toHaveURL(matcher, options);
  }

  /**
   * Assert that the current URL does not match the given pattern.
   */
  protected async expectUrlDoesNotMatch(matcher: RegExp | string, options?: { timeout?: number }): Promise<void> {
    await expect(this.page).not.toHaveURL(matcher, options);
  }
}
