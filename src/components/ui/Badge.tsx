import React from 'react';
import { motion } from 'framer-motion';

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'default';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
}

const variantStyles = {
  primary: 'bg-secondary-emerald/20 text-secondary-emerald border border-secondary-emerald/50',
  success: 'bg-success/20 text-success border border-success/50',
  warning: 'bg-warning/20 text-warning border border-warning/50',
  danger: 'bg-danger/20 text-danger border border-danger/50',
  default: 'bg-surface-card text-text-primary border border-text-secondary/20',
};

const sizeStyles = {
  sm: 'px-2 py-1 text-xs',
  md: 'px-3 py-1.5 text-sm',
  lg: 'px-4 py-2 text-base',
};

export const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ variant = 'default', size = 'md', className, children }, ref) => {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className={`
          inline-flex items-center rounded-full font-medium
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${className}
        `}
      >
        {children}
      </motion.div>
    );
  }
);

Badge.displayName = 'Badge';
