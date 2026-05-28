import React from 'react';
import { motion } from 'framer-motion';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverable?: boolean;
  glassEffect?: boolean;
  className?: string;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, hoverable = true, glassEffect = true, className }, ref) => {
    const baseStyles = glassEffect
      ? 'bg-surface-card backdrop-blur-glass border border-text-secondary/10 shadow-lg'
      : 'bg-surface-dark border border-text-secondary/20';

    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        whileHover={hoverable ? { scale: 1.02 } : undefined}
        className={`
          rounded-2xl p-6 transition-all duration-300
          ${baseStyles}
          ${className}
        `}
      >
        {children}
      </motion.div>
    );
  }
);

Card.displayName = 'Card';
