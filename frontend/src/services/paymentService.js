import api from './api';
import { mockTransactions } from '../data/dummyData';

const mapPayment = (p) => {
  return {
    id: p.id,
    amount: p.amount || 0,
    status: p.status === 'completed' || p.status === 'paid' ? 'paid' : p.status === 'failed' ? 'failed' : 'pending',
    date: p.paid_at || p.date,
    method: p.payment_method || p.method || 'ACH/Direct Deposit',
    invoiceNumber: p.transaction_id || p.invoiceNumber || `INV-${p.id.substring(0, 8)}`,
    description: p.description || `Affiliate Commission Payout - Transaction ${p.transaction_id || ''}`,
  };
};

export const paymentService = {
  getPaymentHistory: async () => {
    try {
      const data = await api.get('/v1/affiliate/payments/');
      if (!data || data.length === 0) return mockTransactions;
      return data.map(mapPayment);
    } catch (err) {
      console.warn('API fetch failed, falling back to mock data:', err);
      return mockTransactions;
    }
  },

  getTransactionDetails: async (id) => {
    try {
      const data = await api.get('/v1/affiliate/payments/');
      const payment = data?.find(p => p.id === id);
      if (!payment) {
        const mockPayment = mockTransactions.find(p => p.id === id);
        if (mockPayment) return mockPayment;
        throw new Error('Transaction record not found');
      }
      return mapPayment(payment);
    } catch (err) {
      console.warn('API fetch failed, falling back to mock data:', err);
      const mockPayment = mockTransactions.find(p => p.id === id);
      if (mockPayment) return mockPayment;
      throw err;
    }
  },

  requestPayout: async (amount) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    if (!amount || amount <= 0) throw new Error('Invalid payout amount');
    return {
      id: 'tx_new_' + Math.random().toString(36).substr(2, 5),
      amount,
      status: 'pending',
      date: new Date().toISOString(),
      method: 'ACH/Direct Deposit',
      invoiceNumber: `INV-REQ-${Math.floor(Math.random() * 9000 + 1000)}`,
      description: 'Affiliate Requested Payout (Processing)',
    };
  }
};

export default paymentService;
