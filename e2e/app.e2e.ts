/**
 * E2E: Open app and navigate to Cart.
 */
import { device, element, by, expect } from 'detox';

describe('App flow', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  it('should show home and navigate to cart', async () => {
    await expect(element(by.text('Truemeds'))).toBeVisible();
    await element(by.text('Cart')).tap();
    await expect(element(by.text('Cart'))).toBeVisible();
    await expect(element(by.text(/item\(s\)/))).toBeVisible();
  });
});
