import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { SignUpDetails, SignUpPage } from '../pages/signUpPage';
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

const signUpDefaults: SignUpDetails = {
  firstName: 'Test',
  lastName: 'User',
  companyName: 'TestCo',
  industry: 'Distributor',
  email: 'test@example.com',
  country: '+380',
  phone: '511111111',
  password: 'Password123!',
};

const buildSignUpDetails = (overrides: Partial<SignUpDetails> = {}): SignUpDetails => ({
  ...signUpDefaults,
  ...overrides,
});

const createUniqueEmail = (prefix = 'testuser'): string => {
  const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return `${prefix}-${uniqueSuffix}@example.com`;
};

test.describe('RepMove Authentication', () => {
  test('Successful login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    // Use credentials from the test data file.
    const { email, password } = existingUser;

    await loginPage.login(email, password);

    await loginPage.expectNotOnSignInPage();

    const dashboard = new DashboardPage(page);
    await dashboard.expectSelectPlanModal();
  });

  test('Login with invalid credentials shows an error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.login('invalid@example.com', 'wrongpassword');

    await loginPage.expectOnSignInPage();

    await loginPage.expectErrorMessage('Invalid to login');
  });

  test('Successful registration with a new unique email', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.goToSignUp();

    const signUpPage = new SignUpPage(page);

    // Generate a unique email address for each test run to avoid collisions.
    const signUpData = buildSignUpDetails({ email: createUniqueEmail() });
    await signUpPage.register(signUpData);

    await signUpPage.expectNotOnSignUpPage({ timeout: 60000 });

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

    const duplicateData = buildSignUpDetails({
      firstName: 'Dup',
      lastName: 'User',
      companyName: 'DupCo',
      email: duplicateEmail,
    });

    await signUpPage.register(duplicateData);

    await signUpPage.expectOnSignUpPage();
    await signUpPage.expectErrorMessage('Invalid to sign up');
  });
});
