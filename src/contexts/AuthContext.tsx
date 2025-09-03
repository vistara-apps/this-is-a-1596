import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { signIn, signUp, signOut, getCurrentUser, updateUserProfile } from '../lib/auth';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, username: string) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (updates: Partial<User>) => Promise<void>;
  isLoading: boolean;
  error: Error | null;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  // Check for current user on app load
  useEffect(() => {
    const checkCurrentUser = async () => {
      try {
        setIsLoading(true);
        const currentUser = await getCurrentUser();
        setUser(currentUser);
      } catch (err) {
        console.error('Error checking current user:', err);
        // Clear any stored user data if there's an error
        localStorage.removeItem('nicheconnect_user');
        localStorage.removeItem('nicheconnect_token');
      } finally {
        setIsLoading(false);
      }
    };

    checkCurrentUser();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const loggedInUser = await signIn(email, password);
      setUser(loggedInUser);
      
      // Store user in localStorage for persistence
      localStorage.setItem('nicheconnect_user', JSON.stringify(loggedInUser));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to login'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, password: string, username: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      const newUser = await signUp(email, password, username);
      setUser(newUser);
      
      // Store user in localStorage for persistence
      localStorage.setItem('nicheconnect_user', JSON.stringify(newUser));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to sign up'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await signOut();
      setUser(null);
      
      // Clear stored user data
      localStorage.removeItem('nicheconnect_user');
      localStorage.removeItem('nicheconnect_token');
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to logout'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const updateUser = async (updates: Partial<User>) => {
    if (!user) {
      throw new Error('No user logged in');
    }
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Only send profile-related updates to the API
      const profileUpdates: { username?: string; avatar?: string } = {};
      if (updates.username) profileUpdates.username = updates.username;
      if (updates.avatar) profileUpdates.avatar = updates.avatar;
      
      // If there are profile updates, send them to the API
      let updatedUser = { ...user };
      if (Object.keys(profileUpdates).length > 0) {
        updatedUser = await updateUserProfile(user.userId, profileUpdates);
      }
      
      // Apply all updates to the local user object
      updatedUser = { ...updatedUser, ...updates };
      setUser(updatedUser);
      
      // Update stored user data
      localStorage.setItem('nicheconnect_user', JSON.stringify(updatedUser));
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to update user'));
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      signup, 
      logout, 
      updateUser,
      isLoading,
      error
    }}>
      {children}
    </AuthContext.Provider>
  );
};
