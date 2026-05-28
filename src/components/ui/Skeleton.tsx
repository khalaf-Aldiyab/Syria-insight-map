import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonProps {
  width?: string;
  height?: string;
  count?: number;
  circle?: boolean;
  className?: string;
}

const shimmerAnimation = {
  animate: {
    backgroundPosition: ['0% 0%', '100% 0%'],
  },
  transition: {
    duration: 2,
    repeat: Infinity,
  },
};

export const Skeleton: React.FC<SkeletonProps> = ({
  width = 'w-full',
  height = 'h-4',
  count = 1,
  circle = false,
  className,
}) => {
  const skeletons = Array.from({ length: count }).map((_, i) => (
    <motion.div
      key={i}
      {...shimmerAnimation}
      className={`
        bg-gradient-to-r from-surface-card to-surface-dark bg-[length:200%_100%]
        ${circle ? 'rounded-full' : 'rounded-lg'}
        ${width} ${height}
        ${className}
        ${i < count - 1 ? 'mb-2' : ''}
      `}
    />
  ));

  return <>{skeletons}</>;
};
