import React from 'react';
import { clsx } from 'clsx';
import { Users, Star } from 'lucide-react';
import { Community } from '../../types';
import { Button } from './Button';

interface CommunityCardProps {
  community: Community;
  variant?: 'default' | 'featured';
  onJoin?: (communityId: string) => void;
  onSelect?: (community: Community) => void;
  isJoined?: boolean;
}

export const CommunityCard: React.FC<CommunityCardProps> = ({
  community,
  variant = 'default',
  onJoin,
  onSelect,
  isJoined = false
}) => {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg p-4 sm:p-6 shadow-card transition-all duration-200 cursor-pointer',
        'hover:shadow-lg hover:scale-[1.02]',
        {
          'border-2 border-accent': variant === 'featured',
          'border border-surface': variant === 'default',
        }
      )}
      onClick={() => onSelect?.(community)}
    >
      {variant === 'featured' && (
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-4 h-4 text-accent" fill="currentColor" />
          <span className="text-sm text-accent font-medium">Featured</span>
        </div>
      )}
      
      <div className="mb-3">
        <h3 className="text-lg font-semibold text-textPrimary mb-1">{community.name}</h3>
        <p className="text-sm text-textSecondary">{community.description}</p>
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-textSecondary" />
          <span className="text-sm text-textSecondary">
            {community.memberCount.toLocaleString()} members
          </span>
        </div>
        
        <Button
          variant={isJoined ? 'ghost' : 'primary'}
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            onJoin?.(community.communityId);
          }}
        >
          {isJoined ? 'Joined' : 'Join'}
        </Button>
      </div>
    </div>
  );
};