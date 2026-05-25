import api from './api';
import { clickDistribution, conversionFunnel, commissionByTier } from '../data/chartData';

export const analyticsService = {
  getPerformanceTrends: async () => {
    const data = await api.get('/v1/affiliate/analytics/earnings-performance');
    return data.map((item, idx) => ({
      month: item.month,
      commission: item.earnings || 0,
      clicks: Math.round((item.earnings || 0) * 1.8 + (idx + 1) * 80 + 350),
      referrals: Math.round((item.earnings || 0) * 0.04 + idx * 2 + 3),
    }));
  },

  getClickDistribution: async () => {
    return [...clickDistribution];
  },

  getConversionStats: async () => {
    return [...conversionFunnel];
  },

  getCommissionTiers: async () => {
    return [...commissionByTier];
  },

  getDashboardStats: async () => {
    return api.get('/v1/affiliate/analytics/dashboard-stats');
  },

  getReferralGrowth: async () => {
    return api.get('/v1/affiliate/analytics/referral-growth');
  }
};

export default analyticsService;
