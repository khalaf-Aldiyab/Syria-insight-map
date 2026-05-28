import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '../ui/Card';
import { ChevronDown } from 'lucide-react';

interface MapLegendProps {
  mode?: 'poverty' | 'opportunity';
  onModeChange?: (mode: 'poverty' | 'opportunity') => void;
}

export const MapLegend: React.FC<MapLegendProps> = ({ mode = 'opportunity', onModeChange }) => {
  const [isExpanded, setIsExpanded] = useState(true);

  const legendItems =
    mode === 'poverty'
      ? [
          { color: '#10B981', label: 'مؤشر فقر منخفض (< 20%)' },
          { color: '#F97316', label: 'مؤشر فقر متوسط (20-30%)' },
          { color: '#EF4444', label: 'مؤشر فقر مرتفع (> 30%)' },
        ]
      : [
          { color: '#10B981', label: 'كثافة فرص عالية (> 75%)' },
          { color: '#F97316', label: 'كثافة فرص متوسطة (65-75%)' },
          { color: '#EF4444', label: 'كثافة فرص منخفضة (< 65%)' },
        ];

  return (
    <Card className="sticky bottom-4 max-w-xs">
      <motion.div className="space-y-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between"
        >
          <h3 className="text-lg font-bold text-text-primary">المفتاح</h3>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown size={20} className="text-text-secondary" />
          </motion.div>
        </button>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              {/* Mode Toggle */}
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

              {/* Legend Items */}
              <div className="space-y-3 pt-2 border-t border-text-secondary/10">
                {legendItems.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-text-secondary text-sm">{item.label}</span>
                  </motion.div>
                ))}
              </div>

              {/* Info */}
              <div className="text-xs text-text-secondary/70 italic pt-2 border-t border-text-secondary/10">
                <p>حجم الدائرة يمثل كثافة الفرص الاستثمارية</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </Card>
  );
};
