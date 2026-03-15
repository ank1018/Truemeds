import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { getScreen } from './componentRegistry';
import type { FlowState } from './flow-state';
import type { RootStackParamList, RootTabParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();

/** Renders the screen for the given FlowState from the registry (lazy). */
function ScreenForFlowState({ flowState }: { flowState: FlowState }) {
  const Screen = getScreen(flowState);
  if (!Screen) return null;
  return <Screen />;
}

function makeTabScreen(flowState: FlowState) {
  return function TabScreen() {
    return <ScreenForFlowState flowState={flowState} />;
  };
}

const HomeTab = makeTabScreen('HOME');
const CategoryTab = makeTabScreen('CATEGORY');
const MyOrdersTab = makeTabScreen('MY_ORDERS');
const AccountTab = makeTabScreen('ACCOUNT');

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Home" component={HomeTab} />
      <Tab.Screen name="Category" component={CategoryTab} />
      <Tab.Screen name="MyOrders" component={MyOrdersTab} />
      <Tab.Screen name="Account" component={AccountTab} />
    </Tab.Navigator>
  );
}

function makeStackScreen(flowState: FlowState) {
  return function StackScreen() {
    return <ScreenForFlowState flowState={flowState} />;
  };
}

const ProductDetailScreen = makeStackScreen('PRODUCT_DETAIL');
const CartScreen = makeStackScreen('CART');
const CheckoutScreen = makeStackScreen('CHECKOUT');
const PaymentScreen = makeStackScreen('PAYMENT');
const AuthScreen = makeStackScreen('AUTH');
const WishlistScreen = makeStackScreen('WISHLIST');

export function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} />
    </Stack.Navigator>
  );
}
