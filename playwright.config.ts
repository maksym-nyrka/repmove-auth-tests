import { defineConfig } from '@playwright/test';

// Base configuration for Playwright tests.  The baseURL can be overridden via
// environment variable `BASE_URL` when invoking tests.  Headless mode is
// enabled by default and the viewport is set to a standard desktop size.

export default defineConfig({
  use: {
    // Staging URL of the RepMove application.  Override this by setting
    // the BASE_URL environment variable when running tests.
    baseURL: process.env.BASE_URL || 'http://dev-repmove-enterprise.web.app',
    headless: false,
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },
  // Location of test files.  Keeping tests in a separate directory improves
  // maintainability and allows Playwright to discover them easily.
  testDir: './tests',
  // Configure timeouts on a per-test basis if required.  Defaults to 30s.
  timeout: 30 * 1000,
});