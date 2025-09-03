import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
  className,
  disabled = false,
  type = 'button'
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out',
        'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-bg',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        
        // Variants
        {
          'bg-primary text-white hover:bg-primary/90': variant === 'primary',
          'bg-surface text-textPrimary hover:bg-surface/80': variant === 'secondary',
          'border border-textSecondary text-textPrimary hover:border-textPrimary': variant === 'outline',
          'text-textSecondary hover:text-textPrimary hover:bg-surface/50': variant === 'ghost',
        },
        
        // Sizes
        {
          'px-3 py-1.5 text-sm rounded-sm': size === 'sm',
          'px-4 py-2 text-base rounded-md': size === 'md',
          'px-6 py-3 text-lg rounded-lg': size === 'lg',
        },
        
        className
      )}
    >
      {children}
    </button>
  );
};