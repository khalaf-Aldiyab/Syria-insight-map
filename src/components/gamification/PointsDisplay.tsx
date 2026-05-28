import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Zap } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface PointsDisplayProps {
  points: number;
  nextLevelPoints?: number;
  showAnimation?: boolean;
}

export const PointsDisplay: React.FC<PointsDisplayProps> = ({
  points,
  nextLevelPoints = 1000,
  showAnimation = true,
}) => {
  const progressPercentage = (points / nextLevelPoints) * 100;
  const capped = Math.min(progressPercentage, 100);

  return (
    <Card>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        <motion.div variants={staggerItem} className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg bg-secondary-emerald/20 flex items-center justify-center">
            <Zap className="text-secondary-emerald" size={24} />
          </div>
          <div>
            <p className="text-text-secondary text-sm">النقاط الإجمالية</p>
            <motion.p
              className="text-3xl font-bold text-secondary-emerald"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              {points.toLocaleString()}
            </motion.p>
          </div>
        </motion.div>

        <motion.div variants={staggerItem} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">التقدم إلى المستوى التالي</span>
            <span className="font-bold text-secondary-emerald">
              {Math.floor(points)} / {nextLevelPoints}
            </span>
          </div>
          <div className="w-full h-3 bg-surface-dark rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${capped}%` }}
              transition={{ duration: showAnimation ? 0.6 : 0, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-secondary-emerald to-accent-gold"
            />
          </div>
        </motion.div>

        {/* Level Rewards */}
        <motion.div variants={staggerItem} className="pt-4 border-t border-text-secondary/10">
          <p className="text-xs text-text-secondary mb-2">المكافآت المقبلة:</p>
          <div className="flex gap-2">
            {[
              { label: '+100 نقطة', progress: capped > 25 ? 100 : (capped / 25) * 100 },
              { label: '+200 نقطة', progress: capped > 50 ? 100 : (capped / 50) * 100 },
              { label: '+300 نقطة', progress: capped > 75 ? 100 : (capped / 75) * 100 },
              { label: 'شارة جديدة', progress: capped },
            ].map((reward, i) => (
              <motion.div
                key={i}
                className="flex-1 text-center p-2 bg-surface-dark rounded-lg"
                whileHover={{ scale: 1.05 }}
              >
                <p className="text-xs text-text-secondary">{reward.label}</p>
                <div className="w-full h-1 bg-surface-dark/50 rounded-full mt-1 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${reward.progress}%` }}
                    transition={{ duration: 0.5, delay: i * 0.05 }}
                    className="h-full bg-secondary-emerald"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Card>
  );
};
