import { demoPassword, expect, test } from './fixtures';

test.beforeEach(async ({ login }) => {
  await login.open();
});

test('standard user reaches the product list', async ({ login, inventory }) => {
  await login.signIn('standard_user', demoPassword);
  await expect(inventory.title()).toHaveText('Products');
});

test('locked user gets a clear rejection', async ({ login }) => {
  await login.signIn('locked_out_user', demoPassword);
  await expect(login.error()).toContainText('this user has been locked out');
});

test('an empty username is rejected', async ({ login }) => {
  await login.submit();
  await expect(login.error()).toContainText('Username is required');
});
