/**
 * App navigation targets. Lives in app because the set of screens/flows is app-specific.
 */

export type FlowState =
  | 'HOME'
  | 'CATEGORY'
  | 'MY_ORDERS'
  | 'ACCOUNT'
  | 'PRODUCT_DETAIL'
  | 'CART'
  | 'CHECKOUT'
  | 'PAYMENT'
  | 'AUTH'
  | 'WISHLIST';

/** Flow states that appear as bottom tabs. */
export const TAB_FLOWS = ['HOME', 'CATEGORY', 'MY_ORDERS', 'ACCOUNT'] as const;
export type TabFlow = (typeof TAB_FLOWS)[number];

export function isTabFlow(flow: FlowState): flow is TabFlow {
  return TAB_FLOWS.includes(flow as TabFlow);
}
