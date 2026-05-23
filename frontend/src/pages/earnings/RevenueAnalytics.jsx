import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, BarChart, Bar, Cell
} from 'recharts';
import useFetch from '../../hooks/useFetch';
import { analyticsService } from '../../services/analyticsService';
import SkeletonLoader from '../../components/loaders/SkeletonLoader';

export const RevenueAnalytics = () => {
  const { data: trends, loading } = useFetch(analyticsService.getPerformanceTrends);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Revenue Analytics</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Perform a deep analysis of your historical payouts, click funnels, and performance yields.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Large Performance Chart */}
        <div className="glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Historical Yield Graph</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Clicks vs Commissions earned</p>
          </div>

          <div className="h-80 w-full">
            {loading ? (
              <div className="w-full h-full shimmer rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revenueCommGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <YAxis tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <RechartsTooltip />
                  <Area type="monotone" dataKey="commission" stroke="#8b5cf6" strokeWidth={2.5} fillOpacity={1} fill="url(#revenueCommGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueAnalytics;
