import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { CompareTool } from '../components/compare/CompareTool';
import { Card } from '../components/ui/Card';
import { fadeInUp } from '../utils/animations';

export const ComparePage: React.FC = () => {
  const [compareMode, setCompareMode] = useState<'side-by-side' | 'radar'>('side-by-side');

  return (
    <div className="py-12">
      <div className="container-responsive">
        {/* Header */}
        <motion.div
          {...fadeInUp}
          className="mb-12 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-secondary-emerald/20 flex items-center justify-center">
              <TrendingUp className="text-secondary-emerald" size={24} />
            </div>
            <div>
              <h1 className="text-4xl laptop:text-5xl font-bold text-gradient">
                مقارنة المحافظات
              </h1>
              <p className="text-text-secondary text-lg">
                قارن بين محافظات مختلفة واختر الأفضل لاستثمارك
              </p>
            </div>
          </div>
        </motion.div>

        {/* Mode Selector */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <Card>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCompareMode('side-by-side')}
                className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all ${
                  compareMode === 'side-by-side'
                    ? 'bg-secondary-emerald text-white'
                    : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
                }`}
              >
                مقارنة جنباً إلى جنب
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCompareMode('radar')}
                className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all ${
                  compareMode === 'radar'
                    ? 'bg-secondary-emerald text-white'
                    : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
                }`}
              >
                مخطط الرادار
              </motion.button>
            </div>
          </Card>
        </motion.div>

        {/* Comparison Tool */}
        <CompareTool mode={compareMode} />
      </div>
    </div>
  );
};
