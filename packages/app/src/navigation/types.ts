import type { FlowState } from './flow-state';

/**
 * Typed param list for the root stack.
 * MainTabs is the bottom-tab navigator; other routes are stack screens.
 */
export type RootStackParamList = {
  MainTabs: { screen?: keyof RootTabParamList };
  ProductDetail: { productId?: string };
  Cart: undefined;
  Checkout: undefined;
  Payment: undefined;
  Auth: undefined;
  Wishlist: undefined;
};

export type RootTabParamList = {
  Home: undefined;
  Category: undefined;
  MyOrders: undefined;
  Account: undefined;
};

/** Route names for the root stack (excluding nested tab names). */
export type RootStackRouteName = keyof RootStackParamList;

/** Map FlowState to stack route name and params. Tab flows go to MainTabs with screen param. */
export function flowStateToRoute(
  flowState: FlowState
): { name: RootStackRouteName; params?: RootStackParamList[keyof RootStackParamList] } {
  switch (flowState) {
    case 'HOME':
      return { name: 'MainTabs', params: { screen: 'Home' } };
    case 'CATEGORY':
      return { name: 'MainTabs', params: { screen: 'Category' } };
    case 'MY_ORDERS':
      return { name: 'MainTabs', params: { screen: 'MyOrders' } };
    case 'ACCOUNT':
      return { name: 'MainTabs', params: { screen: 'Account' } };
    case 'PRODUCT_DETAIL':
      return { name: 'ProductDetail' };
    case 'CART':
      return { name: 'Cart' };
    case 'CHECKOUT':
      return { name: 'Checkout' };
    case 'PAYMENT':
      return { name: 'Payment' };
    case 'AUTH':
      return { name: 'Auth' };
    case 'WISHLIST':
      return { name: 'Wishlist' };
    default:
      return { name: 'MainTabs', params: { screen: 'Home' } };
  }
}

/** Map root stack route name to FlowState (for screens that are 1:1 with flow state). */
export function stackRouteToFlowState(route: RootStackRouteName): FlowState | null {
  const map: Record<string, FlowState> = {
    ProductDetail: 'PRODUCT_DETAIL',
    Cart: 'CART',
    Checkout: 'CHECKOUT',
    Payment: 'PAYMENT',
    Auth: 'AUTH',
    Wishlist: 'WISHLIST',
  };
  return map[route] ?? null;
}

export function tabRouteToFlowState(tab: keyof RootTabParamList): FlowState {
  const map: Record<keyof RootTabParamList, FlowState> = {
    Home: 'HOME',
    Category: 'CATEGORY',
    MyOrders: 'MY_ORDERS',
    Account: 'ACCOUNT',
  };
  return map[tab];
}

/** Derive current FlowState from React Navigation state (for syncing to Redux). */
export function getFlowStateFromNavigationState(state: { routes: { name: string; state?: unknown }[]; index: number }): FlowState {
  const route = state.routes[state.index];
  if (!route) return 'HOME';
  const stackFlow = stackRouteToFlowState(route.name as RootStackRouteName);
  if (stackFlow) return stackFlow;
  if (route.name === 'MainTabs' && route.state && typeof route.state === 'object') {
    const tabState = route.state as { routes?: { name: keyof RootTabParamList }[]; index?: number };
    const tabRoute = tabState.routes?.[tabState.index ?? 0]?.name;
    if (tabRoute) return tabRouteToFlowState(tabRoute);
  }
  return 'HOME';
}
