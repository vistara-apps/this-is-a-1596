import React from 'react';
import { Users, Star } from 'lucide-react';
import { Community } from '../../types';
import { Button } from './Button';

interface CommunityCardProps {
  community: Community;
  isMember?: boolean;
  onJoin?: () => void;
  onLeave?: () => void;
  onClick?: () => void;
  variant?: 'default' | 'featured';
}

export const CommunityCard: React.FC<CommunityCardProps> = ({
  community,
  isMember = false,
  onJoin,
  onLeave,
  onClick,
  variant = 'default'
}) => {
  const handleJoinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isMember && onLeave) {
      onLeave();
    } else if (!isMember && onJoin) {
      onJoin();
    }
  };

  return (
    <div
      className={`bg-surface rounded-lg p-6 shadow-card hover:shadow-lg transition-all duration-200 ${
        onClick ? 'cursor-pointer' : ''
      } ${variant === 'featured' ? 'border-2 border-primary' : ''}`}
      onClick={onClick}
    >
      {variant === 'featured' && (
        <div className="absolute top-2 right-2">
          <Star className="w-5 h-5 text-primary" fill="currentColor" />
        </div>
      )}
      
      <h3 className="font-medium text-lg text-textPrimary mb-2">{community.name}</h3>
      
      <p className="text-textSecondary mb-4 line-clamp-2">{community.description}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-textSecondary">
          <Users className="w-4 h-4" />
          <span>{community.memberCount} members</span>
        </div>
        
        {(onJoin || onLeave) && (
          <Button
            variant={isMember ? 'outline' : 'primary'}
            size="sm"
            onClick={handleJoinClick}
          >
            {isMember ? 'Leave' : 'Join'}
          </Button>
        )}
      </div>
    </div>
  );
};

