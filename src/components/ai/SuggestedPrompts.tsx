import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface SuggestedPromptsProps {
  onSelectPrompt?: (prompt: string) => void;
}

export const SuggestedPrompts: React.FC<SuggestedPromptsProps> = ({ onSelectPrompt }) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-3"
    >
      <motion.h4 variants={staggerItem} className="text-sm font-bold text-text-secondary">
        اقتراحات سريعة:
      </motion.h4>
      <motion.div variants={staggerContainer} className="flex flex-wrap gap-2">
        {[
          'الفرص الآمنة',
          'أعلى عائد',
          'أسرع تعادل',
          'التنمية',
        ].map((prompt, i) => (
          <motion.button
            key={i}
            variants={staggerItem}
            whileHover={{ scale: 1.05 }}
            onClick={() => onSelectPrompt?.(prompt)}
            className="px-3 py-1 bg-secondary-emerald/20 hover:bg-secondary-emerald/30 text-secondary-emerald rounded-full text-xs font-medium transition-all"
          >
            {prompt}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  );
};
