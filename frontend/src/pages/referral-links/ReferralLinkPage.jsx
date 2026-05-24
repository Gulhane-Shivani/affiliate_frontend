import React, { useState } from 'react';
import { Copy, Plus, CheckCircle, ExternalLink, Globe, Award, TrendingUp, Share2, Send, Briefcase, MessageSquare, MessageCircle } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import useFetch from '../../hooks/useFetch';
import { referralService } from '../../services/referralService';
import SkeletonLoader from '../../components/loaders/SkeletonLoader';
import Button from '../../components/buttons/Button';
import FormInput from '../../components/forms/FormInput';
import { useNotifications } from '../../hooks/useNotifications';
import { copyToClipboard } from '../../utils/helpers';
import formatCurrency from '../../utils/formatCurrency';

export const ReferralLinkPage = () => {
  const { user } = useAuth();
  const { data: links, loading, execute: reloadLinks } = useFetch(referralService.getReferralLinks);
  const [newLinkName, setNewLinkName] = useState('');
  const [creating, setCreating] = useState(false);
  const { addNotification } = useNotifications();

  const referralCode = user?.referralCode || 'AFF123';
  const mainReferralUrl = `https://saasplatform.com/register?ref=${referralCode}`;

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

  const shareOnSocial = (platform) => {
    addNotification(`Redirecting to share on ${platform}...`, 'info');
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Referral Links & Tools</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Share your unique referral link and track your marketing campaign performance.
        </p>
      </div>

      {/* Main Referral Link Card */}
      <div className="glass-card p-6 md:p-8 rounded-3xl border-primary-500/10 shadow-lg shadow-primary-500/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/5 rounded-full -mr-32 -mt-32 blur-3xl" />
        
        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary-600 text-white flex items-center justify-center shadow-lg shadow-primary-500/30">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Primary Referral Identity</h2>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mt-0.5">Your unique affiliate coordinate</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Referral Code</label>
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50 border border-slate-100 font-mono text-lg font-black text-primary-600">
                  {referralCode}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Default Registration Link</label>
                <div className="flex items-center gap-2 p-1 pl-4 rounded-2xl bg-slate-50 border border-slate-100 overflow-hidden">
                  <span className="text-xs font-semibold text-slate-500 truncate flex-1">{mainReferralUrl}</span>
                  <button 
                    onClick={() => handleCopy(mainReferralUrl)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-primary-600 hover:border-primary-200 transition-all font-bold text-xs shadow-sm"
                  >
                    <Copy className="w-4 h-4" />
                    Copy
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Quick Social Share</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button 
                  onClick={() => shareOnSocial('Twitter')}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2] hover:text-white transition-all group"
                >
                  <Send className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="text-[10px] font-bold">Twitter</span>
                </button>
                <button 
                  onClick={() => shareOnSocial('LinkedIn')}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-[#0077b5]/10 text-[#0077b5] hover:bg-[#0077b5] hover:text-white transition-all group"
                >
                  <Briefcase className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="text-[10px] font-bold">LinkedIn</span>
                </button>
                <button 
                  onClick={() => shareOnSocial('Facebook')}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-[#4267B2]/10 text-[#4267B2] hover:bg-[#4267B2] hover:text-white transition-all group"
                >
                  <MessageSquare className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="text-[10px] font-bold">Facebook</span>
                </button>
                <button 
                  onClick={() => shareOnSocial('WhatsApp')}
                  className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-all group"
                >
                  <MessageCircle className="w-5 h-5 transition-transform group-hover:scale-110" />
                  <span className="text-[10px] font-bold">WhatsApp</span>
                </button>
              </div>
              <p className="text-[10px] text-slate-400 font-medium italic text-center">
                * Sharing your link across multiple channels increases conversion by up to 40%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Campaign Creator Panel */}
        <div className="lg:col-span-1 glass-card p-6 rounded-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
              <Plus className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-bold text-base">Campaign Builder</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Custom tracking links</p>
            </div>
          </div>

          <form onSubmit={handleCreateLink} className="space-y-4">
            <FormInput
              label="Campaign Segment Name"
              id="linkName"
              placeholder="e.g. Summer Ads 2026"
              value={newLinkName}
              onChange={(e) => setNewLinkName(e.target.value)}
              required
            />
            <Button
              type="submit"
              className="w-full py-4 shadow-lg shadow-primary-500/20"
              isLoading={creating}
              icon={Plus}
            >
              Generate Campaign URL
            </Button>
          </form>
        </div>

        {/* Active Links list */}
        <div className="lg:col-span-2 glass-card p-6 rounded-3xl flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-base">Active Campaigns</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Performance summaries</p>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase tracking-wider">
              Live
            </div>
          </div>

          {loading ? (
            <SkeletonLoader variant="table" />
          ) : (
            <div className="space-y-4">
              {links?.map((link) => (
                <div key={link.id} className="group p-5 rounded-2xl border border-slate-100 bg-white hover:border-primary-200 hover:shadow-xl hover:shadow-primary-500/5 transition-all space-y-4 relative">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                    <div className="space-y-1">
                      <h4 className="text-sm font-extrabold text-slate-800 flex items-center gap-2">
                        {link.name}
                        {link.earnings > 500 && <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />}
                      </h4>
                      <p className="text-[11px] font-bold text-slate-400 font-mono truncate max-w-sm">{link.url}</p>
                    </div>
                    
                    <button 
                      onClick={() => handleCopy(link.url)}
                      className="p-2.5 self-start sm:self-center rounded-xl bg-slate-50 border border-slate-100 text-slate-400 hover:text-primary-600 hover:bg-white hover:border-primary-200 transition-all shadow-sm"
                      title="Copy URL"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-slate-50">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Clicks</span>
                      <span className="text-slate-900 font-black text-sm">{link.clicks.toLocaleString()}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Signups</span>
                      <span className="text-slate-900 font-black text-sm">{link.signups}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Conv. %</span>
                      <span className="text-slate-900 font-black text-sm">{link.conversionRate}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block mb-1">Revenue</span>
                      <span className="text-emerald-600 font-black text-sm">{formatCurrency(link.earnings)}</span>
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
