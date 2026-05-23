import { mockUser } from '../data/dummyData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const earningsService = {
  getEarningsSummary: async () => {
    await delay(500);
    return { ...mockUser.earnings };
  },

  getCommissionHistory: async () => {
    await delay(700);
    // Simple mapped list derived from referrals spending
    return [
      { id: 'comm_001', referrer: 'Acme Corporation', type: 'SaaS Subscription', rate: '20%', amount: 299.00, date: '2026-05-10T14:30:00Z', status: 'approved' },
      { id: 'comm_002', referrer: 'SaaSify Labs', type: 'SaaS Subscription', rate: '20%', amount: 149.00, date: '2026-05-02T10:15:00Z', status: 'approved' },
      { id: 'comm_003', referrer: 'DevFlow Systems', type: 'SaaS Subscription', rate: '20%', amount: 299.00, date: '2026-04-22T11:00:00Z', status: 'approved' },
      { id: 'comm_004', referrer: 'Pixel Perfect Design', type: 'SaaS Subscription', rate: '10%', amount: 15.00, date: '2026-02-12T08:00:00Z', status: 'approved' },
    ];
  }
};

export default earningsService;
