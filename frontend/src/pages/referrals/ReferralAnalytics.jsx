import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import useFetch from '../../hooks/useFetch';
import { analyticsService } from '../../services/analyticsService';
import SkeletonLoader from '../../components/loaders/SkeletonLoader';

export const ReferralAnalytics = () => {
  const { data: trends, loading: trendsLoading } = useFetch(analyticsService.getPerformanceTrends);
  const { data: tiers, loading: tiersLoading } = useFetch(analyticsService.getCommissionTiers);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Referral Conversion Analytics</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Review plan distributions, conversion percentages, and dynamic tiered allocations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Tier Distribution Bar Chart */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Commission by Tier</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Total payout allocations per tier</p>
          </div>

          <div className="h-64 w-full">
            {tiersLoading ? (
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tiers} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="tier" tickLine={false} axisLine={false} style={{ fontSize: 9, fontWeight: 600, fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: 9, fontWeight: 600, fill: '#94a3b8' }} />
                  <RechartsTooltip />
                  <Bar dataKey="amount" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={32}>
                    {tiers?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#8b5cf6' : index === 1 ? '#10b981' : '#f59e0b'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Signup Performance Chart */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Monthly Signup Peaks</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Total active accounts registered per month</p>
          </div>

          <div className="h-64 w-full">
            {trendsLoading ? (
              <div className="w-full h-full shimmer rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="refGradAnalytics" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <RechartsTooltip />
                  <Area type="monotone" dataKey="referrals" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#refGradAnalytics)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReferralAnalytics;
