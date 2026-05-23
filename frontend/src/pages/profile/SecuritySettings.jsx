import React, { useState } from 'react';
import { ShieldCheck, Lock, Check } from 'lucide-react';
import { validatePassword } from '../../utils/validation';
import { useNotifications } from '../../hooks/useNotifications';
import FormInput from '../../components/forms/FormInput';
import Button from '../../components/buttons/Button';

export const SecuritySettings = () => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [updating, setUpdating] = useState(false);
  const { addNotification } = useNotifications();

  const [strengthCheck, setStrengthCheck] = useState({
    isValid: false,
    errors: { minLength: true, letter: true, number: true }
  });

  const handlePasswordChange = (val) => {
    setNewPassword(val);
    setStrengthCheck(validatePassword(val));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!strengthCheck.isValid) {
      addNotification('Please satisfy all password criteria', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      addNotification('Passwords do not match', 'error');
      return;
    }

    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
      addNotification('Security credentials updated successfully!', 'success');
    }, 1500);
  };

  return (
    <div className="glass-card p-6 rounded-2xl max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
        <ShieldCheck className="w-5.5 h-5.5 text-primary-500" />
        <h3 className="text-lg font-bold">Security & Authentication Settings</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <FormInput
          label="Current active password"
          id="oldPassword"
          type="password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
          required
        />

        <FormInput
          label="New secure password"
          id="newPassword"
          type="password"
          value={newPassword}
          onChange={(e) => handlePasswordChange(e.target.value)}
          required
        />

        {/* Criteria details */}
        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800/50 space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Requirements</p>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className={`p-0.5 rounded-full ${!strengthCheck.errors.minLength ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                <Check className="w-3 h-3" />
              </span>
              <span className={!strengthCheck.errors.minLength ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'}>At least 8 characters</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className={`p-0.5 rounded-full ${!strengthCheck.errors.letter ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                <Check className="w-3 h-3" />
              </span>
              <span className={!strengthCheck.errors.letter ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'}>Contains a letter (a-z)</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className={`p-0.5 rounded-full ${!strengthCheck.errors.number ? 'bg-emerald-500/10 text-emerald-500' : 'bg-slate-200 dark:bg-slate-800 text-slate-400'}`}>
                <Check className="w-3 h-3" />
              </span>
              <span className={!strengthCheck.errors.number ? 'text-slate-800 dark:text-slate-200' : 'text-slate-400'}>Contains a number (0-9)</span>
            </div>
          </div>
        </div>

        <FormInput
          label="Confirm new password"
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <Button
          type="submit"
          isLoading={updating}
          icon={ShieldCheck}
        >
          Update Access Credentials
        </Button>
      </form>
    </div>
  );
};

export default SecuritySettings;
