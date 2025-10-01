import { Page, expect, Locator } from '@playwright/test';

/**
 * Encapsulates common interactions and assertions for the RepMove dashboard.
 * The dashboard is displayed after successful authentication and contains the
 * onboarding modal prompting the user to select a plan.
 */
export class DashboardPage {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Returns the locator for the "Select Plan" heading displayed in the
   * onboarding modal.
   */
  selectPlanHeading(): Locator {
    return this.page.getByText('Select Plan');
  }

  /**
   * Assert that the select plan modal is visible to the user.  Fails if the
   * expected heading does not appear.
   */
  async expectSelectPlanModal(): Promise<void> {
    await expect(this.selectPlanHeading()).toBeVisible();
  }
}
