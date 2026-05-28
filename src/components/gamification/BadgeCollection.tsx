import React from 'react';
import { motion } from 'framer-motion';
import { Award, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import confetti from 'canvas-confetti';

interface BadgeCollectionProps {
  badges: string[];
  maxBadges?: number;
}

export const BadgeCollection: React.FC<BadgeCollectionProps> = ({ badges, maxBadges = 12 }) => {
  const emptySlots = Math.max(0, maxBadges - badges.length);

  const handleBadgeClick = () => {
    confetti({
      particleCount: 30,
      spread: 60,
      origin: { x: 0.5, y: 0.5 },
    });
  };

  return (
    <Card>
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Award className="text-accent-gold" size={28} />
          مجموعة الأوسمة ({badges.length}/{maxBadges})
        </h2>

        <div className="grid grid-cols-3 tablet:grid-cols-4 laptop:grid-cols-6 gap-4">
          {/* Earned Badges */}
          {badges.map((badge, i) => (
            <motion.button
              key={`earned-${i}`}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 20,
                delay: i * 0.05,
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleBadgeClick()}
              className="aspect-square rounded-xl bg-gradient-to-br from-accent-gold to-secondary-emerald flex items-center justify-center text-white font-bold text-center p-2 text-xs shadow-lg hover:shadow-xl transition-shadow cursor-pointer group relative"
              title={badge}
            >
              <Sparkles size={20} className="opacity-75" />
              <div className="absolute inset-0 rounded-xl bg-black/0 group-hover:bg-black/10 transition-all" />
            </motion.button>
          ))}

          {/* Empty Slots */}
          {Array.from({ length: emptySlots }).map((_, i) => (
            <motion.div
              key={`empty-${i}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: (badges.length + i) * 0.05 }}
              className="aspect-square rounded-xl bg-surface-dark border-2 border-dashed border-text-secondary/30 flex items-center justify-center text-text-secondary/50"
            >
              <span className="text-2xl">?</span>
            </motion.div>
          ))}
        </div>

        {/* Badge Stats */}
        <div className="pt-4 border-t border-text-secondary/10">
          <p className="text-text-secondary text-sm">
            لقد كسبت {badges.length} من {maxBadges} أوسمة
          </p>
          <div className="mt-2 w-full h-2 bg-surface-dark rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(badges.length / maxBadges) * 100}%` }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="h-full bg-gradient-to-r from-secondary-emerald to-accent-gold"
            />
          </div>
        </div>
      </div>
    </Card>
  );
};
