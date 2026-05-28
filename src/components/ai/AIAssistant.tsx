import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface AIAssistantProps {
  onSelectPrompt?: (prompt: string) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onSelectPrompt }) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-4"
    >
      <motion.h3 variants={staggerItem} className="text-2xl font-bold text-text-primary">
        كيف يمكنني مساعدتك؟
      </motion.h3>
      <motion.div variants={staggerContainer} className="space-y-2">
        {[
          'ما أفضل الفرص الاستثمارية لي؟',
          'قارن بين محافظتين',
          'أخبرني عن الفرص في قطاع التكنولوجيا',
          'ما المخاطر المرتبطة بالاستثمار؟',
        ].map((prompt, i) => (
          <motion.div key={i} variants={staggerItem}>
            <Button
              variant="secondary"
              className="w-full justify-start text-right"
              onClick={() => onSelectPrompt?.(prompt)}
            >
              {prompt}
            </Button>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};
