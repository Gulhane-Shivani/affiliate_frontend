import React from 'react';
import { Send, Twitter, Linkedin, Facebook, MessageSquare, Copy } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';
import { copyToClipboard } from '../../utils/helpers';
import Button from '../../components/buttons/Button';

export const SocialSharing = () => {
  const { addNotification } = useNotifications();
  const promoTemplate = "Unlock 15% off dynamic SaaS subscription tools using promo SARAH50X! Register here: https://saasplatform.com/?ref=SARAH50X";

  const handleCopy = async () => {
    const success = await copyToClipboard(promoTemplate);
    if (success) addNotification('Promo copy template copied!', 'success');
  };

  const channels = [
    { name: 'Twitter/X', icon: Twitter, color: 'bg-slate-900 text-white hover:bg-slate-800' },
    { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-600 text-white hover:bg-blue-500' },
    { name: 'Facebook', icon: Facebook, color: 'bg-indigo-600 text-white hover:bg-indigo-500' },
  ];

  return (
    <div className="glass-card p-6 rounded-2xl max-w-2xl mx-auto space-y-6">
      <div>
        <h3 className="font-bold text-base">Quick Social Promotion Sharing</h3>
        <p className="text-xs text-slate-400 font-semibold mt-0.5">Disseminate templates across public directories</p>
      </div>

      <div className="space-y-4">
        {/* Copy Area */}
        <div className="flex flex-col gap-2">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Twitter/X Promo Copy</label>
          <div className="relative">
            <textarea
              readOnly
              value={promoTemplate}
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-xs font-semibold focus:outline-none custom-scrollbar pr-12"
            />
            <button
              onClick={handleCopy}
              className="absolute right-3.5 top-3.5 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-primary-500 transition-colors shadow-sm"
              title="Copy Template"
            >
              <Copy className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Buttons Split Grid */}
        <div className="grid grid-cols-3 gap-3">
          {channels.map((chan) => {
            const Icon = chan.icon;
            return (
              <Button
                key={chan.name}
                className={`py-3 ${chan.color} flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-2 text-xs`}
                onClick={() => addNotification(`Redirecting to share on ${chan.name}...`, 'info')}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">Share on </span>{chan.name}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SocialSharing;
