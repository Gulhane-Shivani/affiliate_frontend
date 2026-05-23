import { mockUser } from '../data/dummyData';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const authService = {
  login: async (email, password) => {
    await delay(1000);
    // Simple mock auth matching check
    if (email && password) {
      const user = { ...mockUser, email };
      return {
        access_token: 'mock_token_jwt_' + Math.random().toString(36).substr(2),
        user,
      };
    }
    throw new Error('Invalid email or password');
  },

  register: async (name, email, password) => {
    await delay(1200);
    if (!name || !email || !password) {
      throw new Error('Please fill in all registration fields');
    }
    const user = {
      ...mockUser,
      name,
      email,
      id: 'usr_' + Math.random().toString(36).substr(2, 6),
      joinedDate: new Date().toISOString(),
      earnings: { total: 0, pending: 0, unpaid: 0, thisMonth: 0 }
    };
    return {
      access_token: 'mock_token_jwt_' + Math.random().toString(36).substr(2),
      user,
    };
  },

  getCurrentUser: async () => {
    await delay(500);
    const token = localStorage.getItem('auth_token');
    if (!token) throw new Error('Unauthenticated');
    return { ...mockUser };
  },

  logout: () => {
    localStorage.removeItem('auth_token');
    return true;
  },

  updateProfile: async (profileData) => {
    await delay(800);
    return {
      ...mockUser,
      ...profileData,
    };
  }
};

export default authService;
