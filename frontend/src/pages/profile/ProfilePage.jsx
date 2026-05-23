import React, { useState } from 'react';
import { User, Mail, ShieldAlert, Award, Save } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import FormInput from '../../components/forms/FormInput';
import Button from '../../components/buttons/Button';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();
  const { addNotification } = useNotifications();
  
  const [name, setName] = useState(user?.name || 'Sarah Jenkins');
  const [email, setEmail] = useState(user?.email || 'sarah.jenkins@affiliate.io');
  const [updating, setUpdating] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      await updateProfile({ name, email });
      addNotification('Profile details updated successfully!', 'success');
    } catch (err) {
      addNotification(err.message || 'Failed to update profile', 'error');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">Profile Details</h1>
        <p className="text-slate-400 text-sm font-medium mt-1">
          Review your marketing tier ranks and update your contact profile information.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side avatar card */}
        <div className="lg:col-span-1 glass-card p-6 rounded-2xl flex flex-col items-center justify-center text-center gap-4">
          <img 
            src={user?.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'} 
            alt={name} 
            className="w-24 h-24 rounded-full border-4 border-primary-500/20 object-cover shadow-md"
          />
          <div>
            <h3 className="text-lg font-bold">{user?.name || 'Sarah Jenkins'}</h3>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">Joined {new Date(user?.joinedDate || '2025-01-15').toLocaleDateString()}</p>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary-100 text-primary-800 dark:bg-primary-950/40 dark:text-primary-400">
            <Award className="w-3.5 h-3.5" />
            {user?.tier || 'Platinum Elite'}
          </div>
        </div>

        {/* Right Side forms card */}
        <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput
              label="Full Display Name"
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <FormInput
              label="Contact Email Address"
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button
              type="submit"
              isLoading={updating}
              icon={Save}
              className="mt-2"
            >
              Save Profile Details
            </Button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default ProfilePage;
