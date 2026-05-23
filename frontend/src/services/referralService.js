import { mockReferrals, mockReferralLinks } from '../data/dummyData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const referralService = {
  getReferrals: async () => {
    await delay(800);
    return [...mockReferrals];
  },

  getReferralById: async (id) => {
    await delay(400);
    const referral = mockReferrals.find(ref => ref.id === id);
    if (!referral) throw new Error('Referral client not found');
    return { ...referral };
  },

  getReferralLinks: async () => {
    await delay(600);
    return [...mockReferralLinks];
  },

  createReferralLink: async (name) => {
    await delay(1000);
    if (!name) throw new Error('Link name is required');
    const newLink = {
      id: 'link_' + Math.random().toString(36).substr(2, 5),
      name,
      url: `https://saasplatform.com/?ref=SARAH50X&campaign=${encodeURIComponent(name.toLowerCase().replace(/\s+/g, '-'))}`,
      clicks: 0,
      signups: 0,
      conversions: 0,
      conversionRate: '0.00%',
      earnings: 0.00,
      status: 'active',
    };
    mockReferralLinks.push(newLink);
    return newLink;
  }
};

export default referralService;
