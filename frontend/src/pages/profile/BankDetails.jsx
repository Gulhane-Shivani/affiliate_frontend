import React, { useState } from 'react';
import { CreditCard, Landmark, Save } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import FormInput from '../../components/forms/FormInput';
import Button from '../../components/buttons/Button';

export const BankDetails = () => {
  const { user } = useAuth();
  const { addNotification } = useNotifications();

  const [holderName, setHolderName] = useState(user?.bankDetails?.holderName || 'Sarah Jenkins');
  const [bankName, setBankName] = useState(user?.bankDetails?.bankName || 'Silicon Valley Bank');
  const [routingNumber, setRoutingNumber] = useState(user?.bankDetails?.routingNumber || '021000021');
  const [accountNumber, setAccountNumber] = useState(user?.bankDetails?.accountNumber || '1234567890');
  const [payoutMethod, setPayoutMethod] = useState(user?.bankDetails?.payoutMethod || 'ACH/Direct Deposit');
  const [updating, setUpdating] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setUpdating(true);
    setTimeout(() => {
      setUpdating(false);
      addNotification('Settlement banking details saved!', 'success');
    }, 1200);
  };

  return (
    <div className="glass-card p-6 rounded-2xl max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
        <Landmark className="w-5.5 h-5.5 text-primary-500" />
        <h3 className="text-lg font-bold">Settlement Banking Coordinates</h3>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Default Payout Route</label>
          <select
            value={payoutMethod}
            onChange={(e) => setPayoutMethod(e.target.value)}
            className="px-4 py-3 rounded-xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-sm focus:outline-none"
          >
            <option value="ACH/Direct Deposit">ACH/Direct Deposit (Free)</option>
            <option value="PayPal">PayPal (2% transaction fee)</option>
            <option value="Wire Transfer">Wire Transfer ($25 standard fee)</option>
          </select>
        </div>

        <FormInput
          label="Account Holder Name"
          id="holderName"
          type="text"
          value={holderName}
          onChange={(e) => setHolderName(e.target.value)}
          required
        />

        <FormInput
          label="Beneficiary Bank Name"
          id="bankName"
          type="text"
          value={bankName}
          onChange={(e) => setBankName(e.target.value)}
          required
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            label="ABA / Routing number"
            id="routing"
            type="text"
            value={routingNumber}
            onChange={(e) => setRoutingNumber(e.target.value)}
            required
          />

          <FormInput
            label="Account Settlement number"
            id="account"
            type="password"
            value={accountNumber}
            onChange={(e) => setAccountNumber(e.target.value)}
            required
          />
        </div>

        <Button
          type="submit"
          isLoading={updating}
          icon={Save}
        >
          Save Settlement Details
        </Button>
      </form>
    </div>
  );
};

export default BankDetails;
