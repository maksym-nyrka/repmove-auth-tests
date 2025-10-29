# RepMove Authentication Tests

This repository contains Playwright tests for the login and registration flows of the **RepMove** staging application (`http://dev-repmove-enterprise.web.app`).  The tests are written using [Playwright Test](https://playwright.dev/docs/test-intro) and organized with page objects for maintainability.

## Prerequisites

* [Node.js](https://nodejs.org/) version 16 or later.
* [npm](https://docs.npmjs.com/) (included with Node.js).

## Setup

Clone this repository and install the dependencies:

```bash
npm ci # or: npm install
# Install browsers required by Playwright (chromium, firefox, webkit)
npx playwright install
```

The default base URL for the application under test is defined in `playwright.config.ts` and points to the RepMove staging site.  You can override this by setting the `BASE_URL` environment variable when running the tests.

## Running the tests

To run all tests:

```bash
npx playwright test
```

Run against a different base URL:

```bash
BASE_URL="https://your-env.example.com" npx playwright test
```

## Project structure

* `playwright.config.ts` — Playwright configuration file containing base URL and global settings.
* `pages/` — Page object classes (`LoginPage`, `SignUpPage`) encapsulating selectors and actions for authentication pages.
* `tests/` — Test files.  Currently includes `auth.spec.ts` covering the main scenarios.
* `package.json` — NPM metadata and a script to run the tests.

The tests cover:

* **Successful login** with valid credentials (credentials stored in `tests/testData.ts`).
* **Successful registration** using a unique email address.
* **Invalid login** with incorrect credentials.
* **Duplicate registration** using an email that already exists.

Negative and edge‑case validations check that the application remains on the form and displays appropriate error messages when invalid input is submitted.

## Notes

* The scripts rely on visible text (placeholders, button labels) to locate elements.  If the application’s UI changes (e.g. different placeholders or button text), update the selectors in the page object classes accordingly.
* Third‑party OAuth login flows (Google, Apple, Microsoft) are not automated in this suite; only the email/password flows are covered.
* The registration tests create user accounts with synthetic data.  If your backend persists these accounts, you may need to periodically remove them to avoid clutter or collisions.

Feel free to extend or refactor these tests, add more scenarios (such as password reset flows), or adapt them to your organisation’s specific requirements.
