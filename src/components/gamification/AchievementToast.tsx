import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star } from 'lucide-react';
import confetti from 'canvas-confetti';

interface AchievementToastProps {
  achievement?: {
    name: string;
    description: string;
    icon?: React.ReactNode;
  };
  isVisible?: boolean;
}

export const AchievementToast: React.FC<AchievementToastProps> = ({
  achievement,
  isVisible = true,
}) => {
  useEffect(() => {
    if (isVisible && achievement) {
      confetti({
        particleCount: 50,
        spread: 80,
        origin: { x: 0.5, y: 0.3 },
      });
    }
  }, [isVisible, achievement]);

  return (
    <AnimatePresence>
      {isVisible && achievement && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -20 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          className="fixed top-8 right-8 z-50 max-w-sm"
        >
          <div className="bg-gradient-to-r from-accent-gold to-secondary-emerald rounded-2xl p-6 shadow-2xl border border-white/10 backdrop-blur-glass">
            <div className="flex items-start gap-4">
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-shrink-0"
              >
                <Trophy className="text-white" size={32} />
              </motion.div>

              <div className="flex-1">
                <motion.h3
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-white font-bold text-lg mb-1"
                >
                  إنجاز جديد! 🎉
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-white/90 text-sm font-semibold"
                >
                  {achievement.name}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-white/70 text-xs mt-1"
                >
                  {achievement.description}
                </motion.p>
              </div>

              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex-shrink-0"
              >
                <Star className="text-white" size={20} fill="white" />
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
