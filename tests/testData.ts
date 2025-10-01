/**
 * Test data for the authentication tests.  Storing user credentials
 * in a separate module keeps them out of the test logic and makes it
 * easy to update or swap them without touching the test itself.  In a
 * real project these values should be encrypted or loaded from a
 * secure source rather than committed to source control.
 */
export const existingUser = {
  email: 'some@example.com',
  password: 'Password123!',
};