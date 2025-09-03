import React from 'react';
import { Crown, Bell, Shield, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../contexts/AuthContext';

export const Settings: React.FC = () => {
  const { user, updateUser } = useAuth();

  const subscriptionTiers = [
    {
      name: 'Free',
      price: '$0',
      features: ['3 communities', 'Basic AI tools', 'Community discussions'],
      current: user?.subscriptionTier === 'free'
    },
    {
      name: 'Pro',
      price: '$10/mo',
      features: ['Unlimited communities', 'Advanced AI tools', 'Priority support'],
      current: user?.subscriptionTier === 'pro'
    },
    {
      name: 'Premium',
      price: '$25/mo',
      features: ['Everything in Pro', 'Expert mentorship', 'Exclusive resources'],
      current: user?.subscriptionTier === 'premium'
    }
  ];

  return (
    <div className="p-4 sm:p-6 max-w-4xl">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary mb-2">
          Settings
        </h1>
        <p className="text-textSecondary">
          Manage your account and preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Section */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Profile</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Username
              </label>
              <input
                type="text"
                value={user?.username || ''}
                onChange={(e) => updateUser({ username: e.target.value })}
                className="w-full bg-bg text-textPrimary px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Email
              </label>
              <input
                type="email"
                value={user?.email || ''}
                className="w-full bg-bg text-textSecondary px-4 py-3 rounded-lg"
                disabled
              />
            </div>
          </div>
        </div>

        {/* Subscription Section */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <Crown className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-semibold text-textPrimary">Subscription</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.name}
                className={`border rounded-lg p-4 ${
                  tier.current 
                    ? 'border-accent bg-accent/5' 
                    : 'border-bg'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium text-textPrimary">{tier.name}</h3>
                  {tier.current && (
                    <span className="text-xs bg-accent text-white px-2 py-1 rounded">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-2xl font-bold text-textPrimary mb-3">{tier.price}</p>
                <ul className="space-y-1 mb-4">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="text-sm text-textSecondary">
                      • {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={tier.current ? "ghost" : "primary"}
                  size="sm"
                  className="w-full"
                  disabled={tier.current}
                >
                  {tier.current ? 'Active' : 'Upgrade'}
                </Button>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-textPrimary">Email notifications</p>
                <p className="text-sm text-textSecondary">Receive updates about your communities</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-textPrimary">Push notifications</p>
                <p className="text-sm text-textSecondary">Get notified about new posts and comments</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-bg peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="bg-surface rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-textPrimary">Privacy & Security</h2>
          </div>
          
          <div className="space-y-4">
            <Button variant="outline" className="w-full sm:w-auto">
              Change Password
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              Export Data
            </Button>
            <Button variant="outline" className="w-full sm:w-auto text-red-400 border-red-400 hover:bg-red-400/10">
              Delete Account
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};