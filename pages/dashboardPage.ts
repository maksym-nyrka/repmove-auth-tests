import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './basePage';

/**
 * Encapsulates common interactions and assertions for the RepMove dashboard.
 * The dashboard is displayed after successful authentication and contains the
 * onboarding modal prompting the user to select a plan.
 */
export class DashboardPage extends BasePage {
  constructor(page: Page) {
    super(page);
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
