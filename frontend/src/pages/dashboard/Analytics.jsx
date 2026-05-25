import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar
} from 'recharts';
import { TrendingUp, MousePointer, Percent, Award, HelpCircle } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import { analyticsService } from '../../services/analyticsService';
import SkeletonLoader from '../../components/loaders/SkeletonLoader';
import StatsCard from '../../components/cards/StatsCard';

export const Analytics = () => {
  const { data: trends, loading: trendsLoading } = useFetch(analyticsService.getPerformanceTrends);
  const { data: clicks, loading: clicksLoading } = useFetch(analyticsService.getClickDistribution);
  const { data: conversions, loading: conversionsLoading } = useFetch(analyticsService.getConversionStats);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 20 } }
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="space-y-6 md:space-y-8"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Campaign Analytics</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Perform a deep-dive analysis of traffic funnels, referrers, and audience channels.
        </p>
      </div>

      {/* Analytics Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <motion.div variants={itemVariants}>
          <StatsCard
            title="Total Clicks"
            value="19,598"
            trend="+12.4%"
            trendType="up"
            icon={MousePointer}
            iconBg="bg-primary-500/10 text-primary-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatsCard
            title="Conversions"
            value="345"
            trend="+18.7%"
            trendType="up"
            icon={TrendingUp}
            iconBg="bg-emerald-500/10 text-emerald-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatsCard
            title="Avg. Commission"
            value="₹192.50"
            trend="+2.1%"
            trendType="up"
            icon={Award}
            iconBg="bg-amber-500/10 text-amber-500"
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <StatsCard
            title="Churn Rate"
            value="1.2%"
            trend="-0.8%"
            trendType="up"
            icon={Percent}
            iconBg="bg-rose-500/10 text-rose-500"
          />
        </motion.div>
      </div>

      {/* Main Graph Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Click Distribution Pie Chart */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Click Source Distribution</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Where is your audience visiting from?</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            {clicksLoading ? (
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={clicks}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {clicks?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: 11, fontWeight: 600 }} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

        {/* Funnel Conversions Pipeline */}
        <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Conversion Pipeline Funnel</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Click-to-Subscription efficiency checks</p>
          </div>

          <div className="h-64 w-full">
            {conversionsLoading ? (
              <div className="w-full h-full shimmer rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conversions} layout="vertical" margin={{ top: 10, right: 30, left: 30, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                  <XAxis type="number" tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <YAxis dataKey="stage" type="category" tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                  <RechartsTooltip />
                  <Bar dataKey="count" radius={[0, 6, 6, 0]} fill="#8b5cf6" barSize={20}>
                    {conversions?.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 2 ? '#10b981' : index === 1 ? '#a78bfa' : '#c4b5fd'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </motion.div>

      </div>

      {/* Months Performance Details Graph */}
      <motion.div variants={itemVariants} className="glass-card p-6 rounded-2xl flex flex-col gap-6">
        <div>
          <h3 className="font-bold text-base">Referral Registration Logs</h3>
          <p className="text-xs text-slate-400 font-semibold mt-0.5">Detailed monthly signup charts</p>
        </div>

        <div className="h-72 w-full">
          {trendsLoading ? (
            <div className="w-full h-full shimmer rounded-xl" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="refGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" className="dark:stroke-slate-800" />
                <XAxis dataKey="month" tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} />
                <RechartsTooltip />
                <Area type="monotone" dataKey="referrals" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#refGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </motion.div>

    </motion.div>
  );
};

export default Analytics;
