import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: React.ReactNode;
}

const variantStyles = {
  primary: 'bg-gradient-to-r from-secondary-emerald to-accent-gold hover:from-secondary-emerald/90 hover:to-accent-gold/90 text-white shadow-lg shadow-secondary-emerald/40 hover:shadow-xl hover:shadow-secondary-emerald/60 border border-secondary-emerald/50',
  secondary: 'bg-gradient-to-r from-surface-card to-surface-card/50 hover:from-surface-card/80 hover:to-surface-card/40 text-text-primary border border-text-secondary/30 hover:border-secondary-emerald/60 hover:shadow-lg hover:shadow-secondary-emerald/20',
  ghost: 'text-text-primary hover:bg-gradient-to-r hover:from-secondary-emerald/20 hover:to-accent-gold/10 hover:text-secondary-emerald transition-colors',
  danger: 'bg-gradient-to-r from-danger to-danger/80 hover:from-danger/90 hover:to-danger/70 text-white shadow-lg shadow-danger/40 border border-danger/50',
};

const sizeStyles = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', isLoading, className, children, ...props }, ref) => {
    const { disabled, ...otherProps } = props;
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled || isLoading ? 1 : 1.08, y: -2 }}
        whileTap={{ scale: disabled || isLoading ? 1 : 0.92 }}
        disabled={isLoading || disabled}
        className={`
          rounded-xl font-bold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden relative
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
        {...(otherProps as any)}
      >
        {isLoading ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity }}
            className="inline-block w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
        ) : (
          children
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
