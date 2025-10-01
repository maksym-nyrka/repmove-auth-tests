import { Page, Locator } from '@playwright/test';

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

    await this.page.getByPlaceholder('First Name').fill(firstName);
    await this.page.getByPlaceholder('Last Name').fill(lastName);
    await this.page.getByPlaceholder('Company Name').fill(companyName);

    // Select the industry from a dropdown (combobox).  If no matching option
    // exists Playwright will throw an error.  Adjust the option label as
    // necessary to align with the application’s list.
    const industrySelector = this.page.getByRole('combobox', { name: /industry/i });
    if (await industrySelector.count()) {
      try {
        await industrySelector.selectOption({ label: industry });
      } catch {
        // Fall back to selecting the first non‑empty option if the desired
        // industry label is not available.
        const options = await industrySelector.locator('option').all();
        if (options.length > 1) {
          await industrySelector.selectOption(await options[1].getAttribute('value'));
        }
      }
    }

    await this.page.getByPlaceholder('Email').fill(email);

    // The country may be a select or autocomplete widget.  Attempt to fill or
    // select by label; fall back to typing into any input with placeholder
    // matching Country.
    const countryCombo = this.page.getByRole('combobox', { name: /country/i });
    if (await countryCombo.count()) {
      try {
        await countryCombo.selectOption({ label: country });
      } catch {
        // ignore if not found
      }
    } else {
      const countryInput = this.page.getByPlaceholder(/country/i);
      if (await countryInput.count()) {
        await countryInput.fill(country);
      }
    }

    // Fill the phone field.  The phone input may include a country code field;
    // we simply type into the input with placeholder matching “Phone”.
    const phoneInput = this.page.getByPlaceholder(/phone/i);
    if (await phoneInput.count()) {
      await phoneInput.fill(phone);
    }

    await this.page.getByPlaceholder('Password').fill(password);

    // Submit the registration form by clicking the Sign Up button.
    await this.page.getByRole('button', { name: /sign up/i }).click();
  }

  /**
   * Click the link that navigates back to the sign in page.  Useful for
   * toggling between forms in tests.
   */
  async goToSignIn(): Promise<void> {
    await this.page.getByRole('link', { name: /sign in/i }).click();
  }

  /**
   * Attempt to locate an error message on the sign up form.  Uses
   * broad text matching to capture common registration errors such as
   * duplicate accounts or validation failures.
   */
  errorMessage(): Locator {
    return this.page.locator('text=/invalid|exists|already|error|required/i');
  }
}