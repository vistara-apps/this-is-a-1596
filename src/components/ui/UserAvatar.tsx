import React from 'react';
import { clsx } from 'clsx';

interface UserAvatarProps {
  username: string;
  avatar?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({
  username,
  avatar,
  size = 'medium',
  className
}) => {
  const initials = username.slice(0, 2).toUpperCase();
  
  return (
    <div
      className={clsx(
        'rounded-full bg-primary text-white font-medium flex items-center justify-center',
        {
          'w-8 h-8 text-xs': size === 'small',
          'w-10 h-10 text-sm': size === 'medium',
          'w-12 h-12 text-base': size === 'large',
        },
        className
      )}
    >
      {avatar ? (
        <img src={avatar} alt={username} className="w-full h-full rounded-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
};