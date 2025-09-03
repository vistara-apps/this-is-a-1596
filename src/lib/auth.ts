import { supabase } from './supabase';
import { User } from '../types';

/**
 * Sign up a new user
 */
export async function signUp(email: string, password: string, username: string): Promise<User> {
  // First, create the auth user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    console.error('Error signing up:', authError);
    throw new Error(authError.message);
  }

  if (!authData.user) {
    throw new Error('Failed to create user');
  }

  // Then, create the user profile in our users table
  const { data: userData, error: userError } = await supabase
    .from('users')
    .insert({
      id: authData.user.id,
      email,
      username,
      subscription_tier: 'free',
      created_at: new Date().toISOString(),
    })
    .select()
    .single();

  if (userError) {
    console.error('Error creating user profile:', userError);
    // If we fail to create the user profile, we should delete the auth user
    await supabase.auth.admin.deleteUser(authData.user.id);
    throw new Error('Failed to create user profile');
  }

  // Return the user in our application format
  return {
    userId: userData.id,
    username: userData.username,
    email: userData.email,
    joinedCommunities: [],
    subscriptionTier: userData.subscription_tier as 'free' | 'pro' | 'premium',
    avatar: userData.avatar || undefined,
  };
}

/**
 * Sign in an existing user
 */
export async function signIn(email: string, password: string): Promise<User> {
  // Sign in with Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError) {
    console.error('Error signing in:', authError);
    throw new Error(authError.message);
  }

  if (!authData.user) {
    throw new Error('Failed to sign in');
  }

  // Get the user profile
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('*')
    .eq('id', authData.user.id)
    .single();

  if (userError) {
    console.error('Error fetching user profile:', userError);
    throw new Error('Failed to fetch user profile');
  }

  // Get the user's joined communities
  const { data: memberData, error: memberError } = await supabase
    .from('community_members')
    .select('community_id')
    .eq('user_id', userData.id);

  if (memberError) {
    console.error('Error fetching user communities:', memberError);
    throw new Error('Failed to fetch user communities');
  }

  // Return the user in our application format
  return {
    userId: userData.id,
    username: userData.username,
    email: userData.email,
    joinedCommunities: memberData.map(m => m.community_id),
    subscriptionTier: userData.subscription_tier as 'free' | 'pro' | 'premium',
    avatar: userData.avatar || undefined,
  };
}

/**
 * Sign out the current user
 */
export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  
  if (error) {
    console.error('Error signing out:', error);
    throw new Error('Failed to sign out');
  }
}

/**
 * Get the current user
 */
export async function getCurrentUser(): Promise<User | null> {
  const { data: authData } = await supabase.auth.getSession();
  
  if (!authData.session?.user) {
    return null;
  }

  // Get the user profile
  const { data: userData, error: userError } = await supabase
    .from('users')
    .select('*')
    .eq('id', authData.session.user.id)
    .single();

  if (userError) {
    console.error('Error fetching user profile:', userError);
    return null;
  }

  // Get the user's joined communities
  const { data: memberData, error: memberError } = await supabase
    .from('community_members')
    .select('community_id')
    .eq('user_id', userData.id);

  if (memberError) {
    console.error('Error fetching user communities:', memberError);
    return null;
  }

  // Return the user in our application format
  return {
    userId: userData.id,
    username: userData.username,
    email: userData.email,
    joinedCommunities: memberData.map(m => m.community_id),
    subscriptionTier: userData.subscription_tier as 'free' | 'pro' | 'premium',
    avatar: userData.avatar || undefined,
  };
}

/**
 * Update user profile
 */
export async function updateUserProfile(userId: string, updates: {
  username?: string;
  avatar?: string;
}): Promise<User> {
  const { data: userData, error: userError } = await supabase
    .from('users')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();

  if (userError) {
    console.error('Error updating user profile:', userError);
    throw new Error('Failed to update user profile');
  }

  // Get the user's joined communities
  const { data: memberData, error: memberError } = await supabase
    .from('community_members')
    .select('community_id')
    .eq('user_id', userId);

  if (memberError) {
    console.error('Error fetching user communities:', memberError);
    throw new Error('Failed to fetch user communities');
  }

  // Return the updated user
  return {
    userId: userData.id,
    username: userData.username,
    email: userData.email,
    joinedCommunities: memberData.map(m => m.community_id),
    subscriptionTier: userData.subscription_tier as 'free' | 'pro' | 'premium',
    avatar: userData.avatar || undefined,
  };
}

/**
 * Update user subscription tier
 */
export async function updateSubscriptionTier(userId: string, tier: 'free' | 'pro' | 'premium'): Promise<User> {
  const { data: userData, error: userError } = await supabase
    .from('users')
    .update({ subscription_tier: tier })
    .eq('id', userId)
    .select()
    .single();

  if (userError) {
    console.error('Error updating subscription tier:', userError);
    throw new Error('Failed to update subscription tier');
  }

  // Get the user's joined communities
  const { data: memberData, error: memberError } = await supabase
    .from('community_members')
    .select('community_id')
    .eq('user_id', userId);

  if (memberError) {
    console.error('Error fetching user communities:', memberError);
    throw new Error('Failed to fetch user communities');
  }

  // Return the updated user
  return {
    userId: userData.id,
    username: userData.username,
    email: userData.email,
    joinedCommunities: memberData.map(m => m.community_id),
    subscriptionTier: userData.subscription_tier as 'free' | 'pro' | 'premium',
    avatar: userData.avatar || undefined,
  };
}

