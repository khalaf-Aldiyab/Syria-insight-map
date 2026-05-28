import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Target } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface LevelProgressProps {
  currentLevel: number;
  currentPoints: number;
  nextLevelPoints?: number;
}

export const LevelProgress: React.FC<LevelProgressProps> = ({
  currentLevel,
  currentPoints,
  nextLevelPoints = 1000,
}) => {
  const progressPercentage = (currentPoints / nextLevelPoints) * 100;

  const levels = [
    { level: 1, title: 'المبتدئ', icon: '🌱' },
    { level: 2, title: 'المستكشف', icon: '🔍' },
    { level: 3, title: 'المتخصص', icon: '📊' },
    { level: 4, title: 'الخبير', icon: '👨‍💼' },
    { level: 5, title: 'الماهر', icon: '⭐' },
  ];

  const currentLevelInfo = levels.find((l) => l.level === currentLevel) || levels[0];

  return (
    <Card>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-6"
      >
        {/* Current Level Display */}
        <motion.div variants={staggerItem} className="text-center space-y-2">
          <motion.p
            className="text-5xl"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {currentLevelInfo.icon}
          </motion.p>
          <h3 className="text-2xl font-bold text-text-primary">
            المستوى {currentLevel}
          </h3>
          <p className="text-lg text-secondary-emerald font-semibold">
            {currentLevelInfo.title}
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div variants={staggerItem} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">التقدم نحو المستوى التالي</span>
            <span className="font-bold text-secondary-emerald">
              {Math.floor(progressPercentage)}%
            </span>
          </div>
          <div className="w-full h-4 bg-surface-dark rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-secondary-emerald via-accent-gold to-secondary-emerald"
            />
          </div>
        </motion.div>

        {/* Level Milestones */}
        <motion.div variants={staggerItem} className="space-y-2">
          <h4 className="text-sm font-semibold text-text-primary flex items-center gap-2">
            <Target size={16} className="text-secondary-emerald" />
            المحطات
          </h4>
          <div className="space-y-2">
            {levels.map((level) => (
              <motion.div
                key={level.level}
                whileHover={{ scale: 1.02 }}
                className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                  currentLevel >= level.level
                    ? 'bg-secondary-emerald/20'
                    : 'bg-surface-dark'
                }`}
              >
                <span className="text-xl">{level.icon}</span>
                <div className="flex-1">
                  <p className={`font-medium ${
                    currentLevel >= level.level
                      ? 'text-secondary-emerald'
                      : 'text-text-secondary'
                  }`}>
                    {level.title}
                  </p>
                </div>
                {currentLevel >= level.level && (
                  <span className="text-secondary-emerald text-sm font-bold">✓</span>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Rewards */}
        <motion.div variants={staggerItem} className="pt-4 border-t border-text-secondary/10">
          <p className="text-xs text-text-secondary mb-2">مكافآت هذا المستوى:</p>
          <div className="flex gap-2 flex-wrap">
            <span className="px-3 py-1 bg-secondary-emerald/20 text-secondary-emerald rounded-full text-xs font-medium">
              +500 نقطة
            </span>
            <span className="px-3 py-1 bg-accent-gold/20 text-accent-gold rounded-full text-xs font-medium">
              شارة جديدة
            </span>
            <span className="px-3 py-1 bg-secondary-emerald/20 text-secondary-emerald rounded-full text-xs font-medium">
              تحليلات متقدمة
            </span>
          </div>
        </motion.div>
      </motion.div>
    </Card>
  );
};
