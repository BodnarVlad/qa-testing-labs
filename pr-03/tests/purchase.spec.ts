import { demoPassword, expect, test } from './fixtures';

test.beforeEach(async ({ login }) => {
  await login.open();
  await login.signIn('standard_user', demoPassword);
});

test('two selected products appear in the cart', async ({ inventory, cart }) => {
  const products = ['Sauce Labs Backpack', 'Sauce Labs Bike Light'];
  for (const product of products) await inventory.addProduct(product);
  await expect(inventory.cartBadge()).toHaveText('2');
  await inventory.openCart();
  await expect(cart.products()).toHaveText(products);
});

test('checkout ends with a training order confirmation', async ({ inventory, cart, checkout }) => {
  await inventory.addProduct('Sauce Labs Backpack');
  await inventory.openCart();
  await cart.checkout();
  await checkout.fillDetails({ firstName: 'Demo', lastName: 'Student', postalCode: '01001' });
  await checkout.finish();
  await expect(checkout.confirmation()).toHaveText('Thank you for your order!');
});
