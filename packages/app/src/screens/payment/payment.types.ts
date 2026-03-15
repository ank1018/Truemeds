export type PaymentState = {
  method: 'card' | 'upi' | null;
  isProcessing: boolean;
};
