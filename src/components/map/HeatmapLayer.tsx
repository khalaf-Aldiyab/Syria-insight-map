import React from 'react';
import { motion } from 'framer-motion';

interface HeatmapLayerProps {
  mode?: 'poverty' | 'opportunity';
  opacity?: number;
}

export const HeatmapLayer: React.FC<HeatmapLayerProps> = ({
  mode = 'opportunity',
  opacity = 0.6,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0.5 }}
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          mode === 'poverty'
            ? 'radial-gradient(circle, rgba(239, 68, 68, 0.3) 0%, rgba(249, 115, 22, 0.2) 50%, rgba(16, 185, 129, 0.1) 100%)'
            : 'radial-gradient(circle, rgba(16, 185, 129, 0.3) 0%, rgba(34, 197, 94, 0.2) 50%, rgba(96, 165, 250, 0.1) 100%)',
      }}
    />
  );
};
