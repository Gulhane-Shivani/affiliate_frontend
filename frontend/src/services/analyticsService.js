import { monthlyPerformance, clickDistribution, conversionFunnel, commissionByTier } from '../data/chartData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const analyticsService = {
  getPerformanceTrends: async () => {
    await delay(600);
    return [...monthlyPerformance];
  },

  getClickDistribution: async () => {
    await delay(400);
    return [...clickDistribution];
  },

  getConversionStats: async () => {
    await delay(500);
    return [...conversionFunnel];
  },

  getCommissionTiers: async () => {
    await delay(400);
    return [...commissionByTier];
  }
};

export default analyticsService;
