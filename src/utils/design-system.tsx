/* ============================================================================
   🎨 DESIGN SYSTEM UTILITIES - أدوات نظام التصميم
   ============================================================================ */

import syrianAnimations from './animations.config';
import { motion } from 'framer-motion';
import React from 'react';

/**
 * Color utilities - أدوات الألوان
 * استخدم هذه للحصول على ألوان متسقة عبر التطبيق
 */
export const SyrianColors = {
  // Primary
  olive: '#6B7C3F',
  earth: '#6C5D47',
  wheat: '#D68A3B',
  sky: '#4A6A8F',

  // Semantic
  success: '#10B981',
  warning: '#F59E0B',
  error: '#C44536',
  info: '#4A6A8F',

  // Special
  damascusBlue: '#1B4B6B',
  damascusTurquoise: '#4FA5A5',

  // Neutral
  text: '#2A2F3E',
  textSecondary: '#5A5F6E',
  textTertiary: '#7A7F8E',
  bgPrimary: '#FFFEF9',
  bgSecondary: '#F9F7F0',
  border: '#E8EBE0',
};

/**
 * Animation Presets - إعدادات الأنيميشن
 * استخدم هذه مع Framer Motion للحصول على أنيميشن متسقة
 */
export const AnimationPresets = {
  ...syrianAnimations,
};

/**
 * Utility Component: Animated Container
 * حاوية متحركة جاهزة للاستخدام
 */
export const AnimatedContainer = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    animation?: keyof typeof AnimationPresets;
    className?: string;
  }
>(({ children, animation = 'fadeInUp', className }, ref) => {
  const animationConfig = AnimationPresets[animation] as any;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={animationConfig.initial}
      animate={animationConfig.animate}
      exit={animationConfig.exit}
      transition={animationConfig.transition}
    >
      {children}
    </motion.div>
  );
});

AnimatedContainer.displayName = 'AnimatedContainer';

/**
 * Utility Component: Animated Button
 * زر متحرك مع تأثيرات أنيمية
 */
export const AnimatedButton = React.forwardRef<
  HTMLButtonElement,
  {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'gold';
    onClick?: () => void;
    className?: string;
    disabled?: boolean;
  }
>(({ children, variant = 'primary', onClick, className, disabled }, ref) => {
  const variantClass = `btn-syrian-${variant}`;

  return (
    <motion.button
      ref={ref}
      className={`${variantClass} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      onClick={onClick}
      disabled={disabled}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.button>
  );
});

AnimatedButton.displayName = 'AnimatedButton';

/**
 * Utility Component: Card with Animation
 * بطاقة متحركة جاهزة للاستخدام
 */
export const AnimatedCard = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    variant?: 'traditional' | 'modern' | 'opportunity';
    className?: string;
  }
>(({ children, variant = 'modern', className }, ref) => {
  const variantClass = `card-syrian-${variant}`;

  return (
    <motion.div
      ref={ref}
      className={`${variantClass} ${className}`}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
});

AnimatedCard.displayName = 'AnimatedCard';

/**
 * Utility Component: Staggered List
 * قائمة متحركة مع تأثير التتابع
 */
export const StaggeredList = React.forwardRef<
  HTMLDivElement,
  {
    children: React.ReactNode;
    className?: string;
  }
>(({ children, className }, ref) => {
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="initial"
      animate="animate"
      variants={{
        initial: { opacity: 0 },
        animate: {
          opacity: 1,
          transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
          },
        },
      }}
    >
      {React.Children.map(children, (child) => (
        <motion.div
          variants={{
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
          }}
          transition={{ duration: 0.4 }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
});

StaggeredList.displayName = 'StaggeredList';

/**
 * Utility Function: Get Tailwind Class
 * الحصول على فئات Tailwind CSS للألوان
 */
export const getTailwindColorClass = (color: keyof typeof SyrianColors): string => {
  const colorMap: Record<string, string> = {
    olive: 'text-olive-600',
    earth: 'text-earth-600',
    wheat: 'text-wheat-600',
    sky: 'text-sky-600',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500',
  };
  return colorMap[color] || 'text-gray-600';
};

/**
 * Utility Function: Get Background Color Class
 * الحصول على فئات الخلفية
 */
export const getTailwindBgClass = (color: string): string => {
  const bgMap: Record<string, string> = {
    olive: 'bg-olive-600',
    earth: 'bg-earth-600',
    wheat: 'bg-wheat-600',
    sky: 'bg-sky-600',
    success: 'bg-success-500',
    warning: 'bg-warning-500',
    error: 'bg-error-500',
  };
  return bgMap[color] || 'bg-gray-600';
};

/**
 * Utility Component: Badge
 * شارة متحركة
 */
export const Badge = ({
  children,
  variant = 'primary',
  className = '',
}: {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'primary' | 'gold';
  className?: string;
}) => {
  return (
    <span className={`badge-syrian badge-${variant} ${className}`}>
      {children}
    </span>
  );
};

/**
 * Utility Component: Alert
 * تنبيه/إخطار
 */
export const Alert = ({
  children,
  title,
  variant = 'info',
  icon,
  className = '',
}: {
  children: React.ReactNode;
  title?: string;
  variant?: 'success' | 'warning' | 'danger' | 'info';
  icon?: React.ReactNode;
  className?: string;
}) => {
  return (
    <motion.div
      className={`alert-syrian alert-${variant} ${className}`}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {icon && <div className="alert-icon">{icon}</div>}
      <div className="alert-content">
        {title && <div className="alert-title">{title}</div>}
        <div className="alert-message">{children}</div>
      </div>
    </motion.div>
  );
};

/**
 * Utility Component: Loading Spinner
 * مؤشر تحميل
 */
export const LoadingSpinner = ({ size = 'md', color = 'olive' }: { size?: 'sm' | 'md' | 'lg'; color?: string }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  const colorClass = getTailwindColorClass(color as any);

  return (
    <motion.div
      className={`${sizes[size]} border-2 border-current border-t-transparent rounded-full ${colorClass}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    />
  );
};

/**
 * Utility Hook: useAnimationVariant
 * Hook للحصول على إعدادات الأنيميشن
 */
export const useAnimationVariant = (name: keyof typeof AnimationPresets) => {
  return AnimationPresets[name];
};

export default {
  SyrianColors,
  AnimationPresets,
  AnimatedContainer,
  AnimatedButton,
  AnimatedCard,
  StaggeredList,
  Badge,
  Alert,
  LoadingSpinner,
  getTailwindColorClass,
  getTailwindBgClass,
  useAnimationVariant,
};
