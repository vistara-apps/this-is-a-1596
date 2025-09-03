import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export type SubscriptionTier = 'free' | 'pro' | 'premium';

export type SubscriptionPlan = {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  tier: SubscriptionTier;
};

export type SubscriptionStatus = 'active' | 'canceled' | 'past_due' | 'trialing';

export type Subscription = {
  id: string;
  tier: SubscriptionTier;
  status: SubscriptionStatus;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
};

/**
 * Hook for managing user subscriptions
 */
export function useSubscription() {
  const { user, updateUser } = useAuth();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Fetch subscription plans
  useEffect(() => {
    // In a real app, these would come from your backend/Stripe
    setPlans([
      {
        id: 'price_free',
        name: 'Free',
        description: 'Basic access to communities and AI tools',
        price: 0,
        features: [
          'Join up to 3 communities',
          'Basic AI idea generation',
          'Access to public resources'
        ],
        tier: 'free'
      },
      {
        id: 'price_pro_monthly',
        name: 'Pro',
        description: 'Enhanced features for serious builders',
        price: 10,
        features: [
          'Join unlimited communities',
          'Advanced AI tools and validation',
          'Access to premium resources',
          'Create private communities'
        ],
        tier: 'pro'
      },
      {
        id: 'price_premium_monthly',
        name: 'Premium',
        description: 'Complete suite for dedicated entrepreneurs',
        price: 25,
        features: [
          'All Pro features',
          'Direct expert mentorship',
          'Exclusive founder community',
          'Personalized resource curation',
          'Priority support'
        ],
        tier: 'premium'
      }
    ]);
  }, []);

  // Fetch current subscription
  const fetchSubscription = useCallback(async () => {
    if (!user) {
      setSubscription(null);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // In a real app, this would call your backend API
      // For now, we'll simulate with a mock subscription based on the user's tier
      const mockSubscription: Subscription = {
        id: `sub_${Date.now()}`,
        tier: user.subscriptionTier,
        status: 'active',
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // 30 days from now
        cancelAtPeriodEnd: false
      };

      setSubscription(mockSubscription);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch subscription'));
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchSubscription();
  }, [fetchSubscription]);

  /**
   * Upgrade subscription to a new tier
   */
  const upgradeTier = useCallback(async (tier: SubscriptionTier) => {
    if (!user) {
      throw new Error('User must be logged in to upgrade subscription');
    }

    try {
      setLoading(true);
      setError(null);

      // In a real app, this would call your backend API to create a Stripe checkout session
      // For now, we'll simulate the upgrade by updating the user's tier
      
      // Update the user in Supabase
      const { error: updateError } = await supabase
        .from('users')
        .update({ subscription_tier: tier })
        .eq('id', user.userId);

      if (updateError) throw updateError;

      // Update the user in our context
      updateUser({ subscriptionTier: tier });

      // Update the local subscription state
      setSubscription(prev => prev ? {
        ...prev,
        tier,
        // Reset the period end date to simulate a new subscription
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      } : null);

      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to upgrade subscription'));
      return false;
    } finally {
      setLoading(false);
    }
  }, [user, updateUser]);

  /**
   * Cancel subscription
   */
  const cancelSubscription = useCallback(async () => {
    if (!user || !subscription) {
      throw new Error('User must be logged in and have an active subscription to cancel');
    }

    try {
      setLoading(true);
      setError(null);

      // In a real app, this would call your backend API to cancel the Stripe subscription
      // For now, we'll simulate the cancellation

      // Update the local subscription state
      setSubscription(prev => prev ? {
        ...prev,
        cancelAtPeriodEnd: true
      } : null);

      return true;
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to cancel subscription'));
      return false;
    } finally {
      setLoading(false);
    }
  }, [user, subscription]);

  /**
   * Check if a feature is available for the current subscription tier
   */
  const canAccess = useCallback((feature: 'premium_resources' | 'unlimited_communities' | 'advanced_ai' | 'create_community' | 'mentorship') => {
    if (!user) return false;

    switch (feature) {
      case 'premium_resources':
        return user.subscriptionTier === 'pro' || user.subscriptionTier === 'premium';
      case 'unlimited_communities':
        return user.subscriptionTier === 'pro' || user.subscriptionTier === 'premium';
      case 'advanced_ai':
        return user.subscriptionTier === 'pro' || user.subscriptionTier === 'premium';
      case 'create_community':
        return user.subscriptionTier === 'pro' || user.subscriptionTier === 'premium';
      case 'mentorship':
        return user.subscriptionTier === 'premium';
      default:
        return false;
    }
  }, [user]);

  return {
    subscription,
    plans,
    loading,
    error,
    upgradeTier,
    cancelSubscription,
    canAccess,
    refetch: fetchSubscription
  };
}

