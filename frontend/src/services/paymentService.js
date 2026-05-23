import { mockTransactions } from '../data/dummyData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const paymentService = {
  getPaymentHistory: async () => {
    await delay(700);
    return [...mockTransactions];
  },

  getTransactionDetails: async (id) => {
    await delay(300);
    const tx = mockTransactions.find(t => t.id === id);
    if (!tx) throw new Error('Transaction record not found');
    return { ...tx };
  },

  requestPayout: async (amount) => {
    await delay(1200);
    if (!amount || amount <= 0) throw new Error('Invalid payout amount');
    const newTx = {
      id: 'tx_' + Math.random().toString(36).substr(2, 5),
      amount,
      status: 'pending',
      date: new Date().toISOString(),
      method: 'ACH/Direct Deposit',
      invoiceNumber: `INV-2026-00${mockTransactions.length + 1}`,
      description: 'Affiliate Requested Payout',
    };
    mockTransactions.unshift(newTx);
    return newTx;
  }
};

export default paymentService;
