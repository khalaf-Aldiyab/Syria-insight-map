import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Flame, Layers } from 'lucide-react';

interface HeatmapControllerProps {
  mode: 'poverty' | 'opportunity';
  onModeChange?: (mode: 'poverty' | 'opportunity') => void;
  heatmapVisible?: boolean;
  onToggleHeatmap?: (visible: boolean) => void;
}

export const HeatmapController: React.FC<HeatmapControllerProps> = ({
  mode,
  onModeChange,
  heatmapVisible = true,
  onToggleHeatmap,
}) => {
  return (
    <Card className="p-4 space-y-4">
      <h3 className="text-sm font-bold text-text-primary flex items-center gap-2">
        <Flame size={16} className="text-secondary-emerald" />
        التحكم بالحرارة
      </h3>

      {/* Heatmap Toggle */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        onClick={() => onToggleHeatmap?.(!heatmapVisible)}
        className={`w-full py-2 px-4 rounded-lg transition-all font-medium flex items-center justify-between ${
          heatmapVisible
            ? 'bg-secondary-emerald/20 text-secondary-emerald border border-secondary-emerald/50'
            : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
        }`}
      >
        <span className="flex items-center gap-2">
          <Layers size={16} />
          خريطة الحرارة
        </span>
        <span>{heatmapVisible ? '✓' : '○'}</span>
      </motion.button>

      {/* Mode Selector */}
      <div className="space-y-2">
        <p className="text-xs text-text-secondary font-semibold">الوضع</p>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onModeChange?.('opportunity')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === 'opportunity'
                ? 'bg-secondary-emerald text-white'
                : 'bg-surface-dark text-text-secondary hover:bg-surface-dark/80'
            }`}
          >
            الفرص
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => onModeChange?.('poverty')}
            className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              mode === 'poverty'
                ? 'bg-danger text-white'
                : 'bg-surface-dark text-text-secondary hover:bg-surface-dark/80'
            }`}
          >
            الفقر
          </motion.button>
        </div>
      </div>
    </Card>
  );
};
