import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { clsx } from 'clsx';
import { 
  Home, 
  Search, 
  Users, 
  Lightbulb, 
  CheckCircle, 
  Settings,
  Crown,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  onOpenAI?: (variant: 'ideaGen' | 'validation') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onOpenAI }) => {
  const { user } = useAuth();
  const location = useLocation();
  const [aiModalOpen, setAiModalOpen] = useState(false);
  
  // Get the current active path
  const currentPath = location.pathname.split('/')[1] || 'dashboard';

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 'discover', label: 'Discover', icon: Search, path: '/discover' },
    { id: 'communities', label: 'My Communities', icon: Users, path: '/communities' },
    { id: 'resources', label: 'Resources', icon: BookOpen, path: '/resources' },
  ];

  const aiTools = [
    { id: 'idea-gen', label: 'Idea Generator', icon: Lightbulb, variant: 'ideaGen' as const },
    { id: 'validation', label: 'Idea Validator', icon: CheckCircle, variant: 'validation' as const },
  ];

  const handleAIToolClick = (variant: 'ideaGen' | 'validation') => {
    if (onOpenAI) {
      onOpenAI(variant);
    } else {
      // If onOpenAI is not provided, we could implement a fallback
      // For now, just log a message
      console.log(`AI Tool clicked: ${variant}`);
      setAiModalOpen(true);
    }
  };

  return (
    <div className="w-64 bg-surface h-full p-4 border-r border-bg">
      {/* User Section */}
      <div className="mb-6">
        <div className="flex items-center gap-3 p-3 bg-bg rounded-lg">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-medium">
              {user?.username?.slice(0, 2).toUpperCase() || 'U'}
            </span>
          </div>
          <div className="flex-1">
            <p className="font-medium text-textPrimary">{user?.username || 'User'}</p>
            <div className="flex items-center gap-1">
              {user?.subscriptionTier === 'premium' && (
                <Crown className="w-3 h-3 text-accent" />
              )}
              <span className="text-xs text-textSecondary capitalize">
                {user?.subscriptionTier || 'free'} plan
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="space-y-2 mb-6">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors',
              currentPath === item.id
                ? 'bg-primary text-white'
                : 'text-textSecondary hover:text-textPrimary hover:bg-bg'
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      {/* AI Tools */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-textSecondary mb-3 px-3">AI Tools</h3>
        <div className="space-y-2">
          {aiTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => handleAIToolClick(tool.variant)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-textSecondary hover:text-textPrimary hover:bg-bg transition-colors"
            >
              <tool.icon className="w-5 h-5" />
              <span>{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <Link
        to="/settings"
        className={clsx(
          'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors',
          currentPath === 'settings'
            ? 'bg-primary text-white'
            : 'text-textSecondary hover:text-textPrimary hover:bg-bg'
        )}
      >
        <Settings className="w-5 h-5" />
        <span>Settings</span>
      </Link>
    </div>
  );
};
