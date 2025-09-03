import React, { ReactNode } from 'react';
import { clsx } from 'clsx';

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'default',
  className
}) => {
  const getTabStyles = (tabId: string) => {
    const isActive = tabId === activeTab;

    switch (variant) {
      case 'pills':
        return clsx(
          'px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap transition-colors',
          isActive
            ? 'bg-primary text-white'
            : 'text-textSecondary hover:text-textPrimary hover:bg-bg'
        );
      case 'underline':
        return clsx(
          'px-4 py-2 font-medium text-sm whitespace-nowrap border-b-2 transition-colors',
          isActive
            ? 'text-primary border-primary'
            : 'text-textSecondary hover:text-textPrimary border-transparent'
        );
      default:
        return clsx(
          'px-4 py-2 font-medium text-sm whitespace-nowrap transition-colors',
          isActive
            ? 'text-primary'
            : 'text-textSecondary hover:text-textPrimary'
        );
    }
  };

  return (
    <div className={clsx('flex overflow-x-auto', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={getTabStyles(tab.id)}
        >
          <div className="flex items-center gap-2">
            {tab.icon}
            <span>{tab.label}</span>
          </div>
        </button>
      ))}
    </div>
  );
};

