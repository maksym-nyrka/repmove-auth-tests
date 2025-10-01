import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { SignUpPage } from '../pages/signUpPage';
import { DashboardPage } from '../pages/dashboardPage';
import { existingUser } from './testData';

/**
 * End‑to‑end tests for the RepMove authentication flows.  These tests cover
 * successful login and registration as well as common negative scenarios
 * such as invalid credentials and duplicate account registration.  The
 * selectors used here rely on placeholder text and button labels as
 * displayed in the staging environment.  If the application’s UI changes,
 * update the page object classes accordingly.
 */

test.describe('RepMove Authentication', () => {
  test('Successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Use credentials from the test data file by default.  Environment variables
    // can still override these values if provided (useful for CI or local runs).
    const email = process.env.VALID_EMAIL || existingUser.email;
    const password = process.env.VALID_PASSWORD || existingUser.password;

    await loginPage.login(email, password);

    // After a successful login the application should redirect away from the
    // sign in page.  Assert that the URL no longer contains /auth/sign-in.
    await expect(page).not.toHaveURL(/\/auth\/sign\-in/);

    const dashboard = new DashboardPage(page);
    await dashboard.expectSelectPlanModal();
  });

  test('Login with invalid credentials shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('invalid@example.com', 'wrongpassword');

    // Stay on the sign in page and expect an error message to appear.
    await expect(page).toHaveURL(/\/auth\/sign\-in/);

    const error = loginPage.errorMessage();
    await expect(error).toBeVisible();
    await expect(error).toHaveText("Invalid to login");
  });

  test('Successful registration with a new unique email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.goToSignUp();

    const signUpPage = new SignUpPage(page);

    // Generate a unique email address for each test run to avoid collisions.
    const timestamp = Date.now();
    const newEmail = `testuser${timestamp}@example.com`;

    await signUpPage.register({
      firstName: 'Test',
      lastName: 'User',
      companyName: 'TestCo',
      industry: 'Distributor',
      email: newEmail,
      country: '+380',
      phone: '511111111',
      password: 'Password123!',
    });

    // On successful registration the application should navigate away from the
    // sign up page.  Assert that the URL no longer contains /auth/sign-up.
    await expect(page).not.toHaveURL(/\/auth\/sign\-up/, { timeout: 60000 });

    const dashboard = new DashboardPage(page);
    await dashboard.expectSelectPlanModal();
  });

  test('Registration with duplicate email shows an error', async ({ page }) => {
    const signUpPage = new SignUpPage(page);
    await signUpPage.goto();

    // The duplicate email test uses a static address.  Ensure this account
    // exists beforehand (e.g. by running the previous test or creating it
    // manually).  Attempt to register with the same email twice.
    const duplicateEmail = 'duplicate@example.com';

    await signUpPage.register({
      firstName: 'Dup',
      lastName: 'User',
      companyName: 'DupCo',
      industry: 'Distributor',
      email: duplicateEmail,
      country: '+380',
      phone: '511111111',
      password: 'Password123!',
    });

    // A duplicate account should not be created and an error message should
    // appear.  We remain on the sign up page and expect the error locator
    // to be visible.
    await expect(page).toHaveURL(/\/auth\/sign\-up/);
    const error = signUpPage.errorMessage();
    await expect(error).toBeVisible();
    await expect(error).toHaveText('Invalid to sign up');
  });
});
