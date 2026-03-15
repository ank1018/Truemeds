/**
 * Critical path screens – loaded with the app for fast first paint.
 * Includes main tab screens so tab switching is instant.
 */
import type { ComponentType } from 'react';
import { HomeView } from '../../screens/home';
import { AuthView } from '../../screens/auth';
import { CategoryView } from '../../screens/category';
import { MyOrdersView } from '../../screens/my-orders';
import { AccountView } from '../../screens/account';

export const criticalScreens = {
  HOME: () => HomeView as ComponentType<object>,
  AUTH: () => AuthView as ComponentType<object>,
  CATEGORY: () => CategoryView as ComponentType<object>,
  MY_ORDERS: () => MyOrdersView as ComponentType<object>,
  ACCOUNT: () => AccountView as ComponentType<object>,
} as const;
