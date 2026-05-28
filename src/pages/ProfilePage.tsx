import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Award } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { points, level, badges, achievements, exploredGovernorates } = useAppStore();

  return (
    <div className="container-responsive py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <h1 className="text-4xl font-bold text-gradient">الملف الشخصي</h1>

        {/* Stats */}
        <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6">
          <Card>
            <div className="text-center">
              <p className="text-4xl font-bold text-secondary-emerald mb-2">{points}</p>
              <p className="text-text-secondary">النقاط الإجمالية</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-4xl font-bold text-accent-gold mb-2">{level}</p>
              <p className="text-text-secondary">المستوى الحالي</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-4xl font-bold text-secondary-emerald mb-2">
                {exploredGovernorates.length}
              </p>
              <p className="text-text-secondary">محافظات مستكشفة</p>
            </div>
          </Card>
        </div>

        {/* Badges */}
        <Card>
          <h2 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <Award className="text-accent-gold" size={24} />
            الأوسمة المكتسبة
          </h2>
          {badges.length > 0 ? (
            <div className="grid grid-cols-2 tablet:grid-cols-4 gap-4">
              {badges.map((badge) => (
                <motion.div
                  key={badge}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="aspect-square rounded-lg bg-gradient-to-br from-accent-gold to-secondary-emerald flex items-center justify-center text-white text-sm font-bold text-center p-2"
                >
                  {badge}
                </motion.div>
              ))}
            </div>
          ) : (
            <p className="text-text-secondary">لم تكتسب أي أوسمة حتى الآن</p>
          )}
        </Card>

        {/* Achievements */}
        {achievements.length > 0 && (
          <Card>
            <h2 className="text-2xl font-bold text-text-primary mb-6">الإنجازات</h2>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="p-4 bg-surface-dark rounded-lg border border-text-secondary/10"
                >
                  <p className="font-bold text-text-primary">{achievement.name}</p>
                  <p className="text-text-secondary text-sm">{achievement.description}</p>
                  <p className="text-text-secondary text-xs mt-2">
                    تم الحصول عليها: {new Date(achievement.unlockedAt).toLocaleDateString('ar')}
                  </p>
                </motion.div>
              ))}
            </div>
          </Card>
        )}
      </motion.div>
    </div>
  );
};
