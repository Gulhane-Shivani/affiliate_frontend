import React, { useState } from 'react';
import { Copy, Plus, CheckCircle, ExternalLink, Globe, Award, TrendingUp } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import { referralService } from '../../services/referralService';
import SkeletonLoader from '../../components/loaders/SkeletonLoader';
import Button from '../../components/buttons/Button';
import FormInput from '../../components/forms/FormInput';
import { useNotifications } from '../../hooks/useNotifications';
import { copyToClipboard } from '../../utils/helpers';
import formatCurrency from '../../utils/formatCurrency';

export const ReferralLinkPage = () => {
  const { data: links, loading, execute: reloadLinks } = useFetch(referralService.getReferralLinks);
  const [newLinkName, setNewLinkName] = useState('');
  const [creating, setCreating] = useState(false);
  const { addNotification } = useNotifications();

  const handleCreateLink = async (e) => {
    e.preventDefault();
    if (!newLinkName.trim()) return;

    setCreating(true);
    try {
      await referralService.createReferralLink(newLinkName);
      addNotification('New campaign link generated successfully!', 'success');
      setNewLinkName('');
      reloadLinks();
    } catch (err) {
      addNotification(err.message || 'Failed to generate link', 'error');
    } finally {
      setCreating(false);
    }
  };

  const handleCopy = async (url) => {
    const success = await copyToClipboard(url);
    if (success) {
      addNotification('Link copied to clipboard!', 'success');
    } else {
      addNotification('Failed to copy link', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Campaign Tracker Links</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Generate custom tracking links and audit click-to-signup conversion rates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Creator Panel Card */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Generate Campaign Link</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Build a segmented campaign promo link</p>
          </div>

          <form onSubmit={handleCreateLink} className="space-y-4">
            <FormInput
              label="Campaign Segment Name"
              id="linkName"
              placeholder="e.g. Summer Newsletter 2026"
              value={newLinkName}
              onChange={(e) => setNewLinkName(e.target.value)}
              required
            />
            <Button
              type="submit"
              className="w-full"
              isLoading={creating}
              icon={Plus}
            >
              Generate URL
            </Button>
          </form>
        </div>

        {/* Right Active Links list Table Card */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl flex flex-col gap-6">
          <div>
            <h3 className="font-bold text-base">Active Tracking Coordinates</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Live clicks and conversions summaries</p>
          </div>

          {loading ? (
            <SkeletonLoader variant="table" />
          ) : (
            <div className="space-y-4">
              {links?.map((link) => (
                <div key={link.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 hover:border-slate-200 dark:hover:border-slate-700 transition-all space-y-3.5 relative">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">{link.name}</h4>
                      <p className="text-xs font-semibold text-slate-400 font-mono mt-0.5 truncate max-w-sm sm:max-w-md">{link.url}</p>
                    </div>
                    
                    <button 
                      onClick={() => handleCopy(link.url)}
                      className="p-2 self-start sm:self-center rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-primary-500 dark:hover:text-primary-400 hover:scale-105 transition-all shadow-sm"
                      title="Copy URL"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Clicks and conversion rates */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Total Clicks</span>
                      <span className="text-slate-900 dark:text-white font-bold text-sm block mt-0.5">{link.clicks.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Signups</span>
                      <span className="text-slate-900 dark:text-white font-bold text-sm block mt-0.5">{link.signups}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Conversions</span>
                      <span className="text-slate-900 dark:text-white font-bold text-sm block mt-0.5">{link.conversions}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Yield Payouts</span>
                      <span className="text-emerald-500 font-black text-sm block mt-0.5">{formatCurrency(link.earnings)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReferralLinkPage;
