import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, Bell, Search, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/Button';

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="bg-surface border-b border-bg">
      <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">N</span>
          </div>
          <span className="text-lg font-bold text-textPrimary hidden sm:block">
            NicheConnect
          </span>
        </Link>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-md mx-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search communities, resources..."
              className="w-full bg-bg text-textPrimary pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-textSecondary hover:text-textPrimary rounded-lg">
            <Bell className="w-5 h-5" />
          </button>
          
          <button
            className="md:hidden p-2 text-textSecondary hover:text-textPrimary rounded-lg"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
          >
            {showMobileMenu ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          
          <div className="relative">
            <button
              className="flex items-center gap-2"
              onClick={() => setShowUserMenu(!showUserMenu)}
            >
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {user?.username?.slice(0, 2).toUpperCase() || 'U'}
                </span>
              </div>
              <span className="text-textPrimary hidden sm:block">
                {user?.username || 'User'}
              </span>
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-surface rounded-lg shadow-lg py-2 z-10">
                <Link
                  to="/settings"
                  className="block px-4 py-2 text-textPrimary hover:bg-bg"
                  onClick={() => setShowUserMenu(false)}
                >
                  Settings
                </Link>
                <button
                  className="block w-full text-left px-4 py-2 text-textPrimary hover:bg-bg"
                  onClick={() => {
                    logout();
                    setShowUserMenu(false);
                  }}
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-bg p-4">
          <div className="mb-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search communities, resources..."
                className="w-full bg-bg text-textPrimary pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-textSecondary" />
            </div>
          </div>
          
          <nav className="space-y-2">
            <Link
              to="/dashboard"
              className="block px-3 py-2 rounded-lg text-textPrimary hover:bg-bg"
              onClick={() => setShowMobileMenu(false)}
            >
              Dashboard
            </Link>
            <Link
              to="/discover"
              className="block px-3 py-2 rounded-lg text-textPrimary hover:bg-bg"
              onClick={() => setShowMobileMenu(false)}
            >
              Discover
            </Link>
            <Link
              to="/communities"
              className="block px-3 py-2 rounded-lg text-textPrimary hover:bg-bg"
              onClick={() => setShowMobileMenu(false)}
            >
              My Communities
            </Link>
            <Link
              to="/resources"
              className="block px-3 py-2 rounded-lg text-textPrimary hover:bg-bg"
              onClick={() => setShowMobileMenu(false)}
            >
              Resources
            </Link>
            <Link
              to="/settings"
              className="block px-3 py-2 rounded-lg text-textPrimary hover:bg-bg"
              onClick={() => setShowMobileMenu(false)}
            >
              Settings
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

