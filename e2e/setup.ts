/**
 * Detox E2E setup.
 */
import { device } from 'detox';
import * as detox from 'detox';

beforeAll(async () => {
  await detox.init();
});

beforeEach(async () => {
  await device.reloadReactNative();
});

afterAll(async () => {
  await detox.cleanup();
});
