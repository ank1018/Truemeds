export type CheckoutState = {
  step: 'cart' | 'address' | 'payment' | 'confirm';
  orderId: string | null;
};
