import React from 'react';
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
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenAI: (variant: 'ideaGen' | 'validation') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  activeTab, 
  onTabChange, 
  onOpenAI 
}) => {
  const { user } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'communities', label: 'My Communities', icon: Users },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  const aiTools = [
    { id: 'idea-gen', label: 'Idea Generator', icon: Lightbulb, variant: 'ideaGen' as const },
    { id: 'validation', label: 'Idea Validator', icon: CheckCircle, variant: 'validation' as const },
  ];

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
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={clsx(
              'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors',
              activeTab === item.id
                ? 'bg-primary text-white'
                : 'text-textSecondary hover:text-textPrimary hover:bg-bg'
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* AI Tools */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-textSecondary mb-3 px-3">AI Tools</h3>
        <div className="space-y-2">
          {aiTools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onOpenAI(tool.variant)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-textSecondary hover:text-textPrimary hover:bg-bg transition-colors"
            >
              <tool.icon className="w-5 h-5" />
              <span>{tool.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Settings */}
      <button
        onClick={() => onTabChange('settings')}
        className={clsx(
          'w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors',
          activeTab === 'settings'
            ? 'bg-primary text-white'
            : 'text-textSecondary hover:text-textPrimary hover:bg-bg'
        )}
      >
        <Settings className="w-5 h-5" />
        <span>Settings</span>
      </button>
    </div>
  );
};