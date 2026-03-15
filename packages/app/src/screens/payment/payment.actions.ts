import { createAppThunks } from '../../store';
import { analyticsIOAction } from '@truemeds/io';
import { setProcessing } from './payment.reducers';

const paymentThunks = createAppThunks('payment', {
  process: async (_, { dispatch, extra }) => {
    dispatch(setProcessing(true));
    try {
      extra.runIO(analyticsIOAction({ event: 'payment_started', props: {} }));
    } finally {
      dispatch(setProcessing(false));
    }
  },
});

export const processPaymentThunk = paymentThunks.process;
