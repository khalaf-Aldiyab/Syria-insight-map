import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { TrendingUp, AlertCircle, Target } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface OverviewTabProps {
  governorate: any;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ governorate }) => {
  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      {/* Overview Text */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-2xl font-bold text-text-primary mb-4">نظرة عامة</h3>
          <p className="text-text-secondary leading-relaxed">
            محافظة {governorate.name} تتمتع بموقع استراتيجي مهم في سوريا. تتمتع بإمكانيات اقتصادية متنوعة
            وموارد طبيعية غنية. توفر المحافظة فرصاً استثمارية متعددة في قطاعات مختلفة منها الزراعة والصناعة والخدمات.
          </p>
        </Card>
      </motion.div>

      {/* Key Indicators */}
      <motion.div variants={staggerItem} className="space-y-4">
        <h3 className="text-xl font-bold text-text-primary">المؤشرات الرئيسية</h3>
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary-emerald/20 flex items-center justify-center">
                <TrendingUp className="text-secondary-emerald" size={24} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">معدل النمو</p>
                <p className="text-2xl font-bold text-secondary-emerald">+4.5%</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-accent-gold/20 flex items-center justify-center">
                <Target className="text-accent-gold" size={24} />
              </div>
              <div>
                <p className="text-text-secondary text-sm">كثافة السكان</p>
                <p className="text-2xl font-bold text-accent-gold">
                  {(governorate.population / governorate.area).toFixed(0)} /كم²
                </p>
              </div>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Economic Strengths */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-xl font-bold text-text-primary mb-4">نقاط القوة الاقتصادية</h3>
          <ul className="space-y-3">
            {[
              'بنية تحتية متطورة وشبكات نقل فعالة',
              'قوى عاملة مدربة ومؤهلة',
              'موقع استراتيجي متميز',
              'موارد طبيعية متنوعة',
            ].map((strength, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-secondary-emerald mt-2 flex-shrink-0" />
                <span className="text-text-secondary">{strength}</span>
              </motion.li>
            ))}
          </ul>
        </Card>
      </motion.div>

      {/* Challenges */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-xl font-bold text-text-primary mb-4 flex items-center gap-2">
            <AlertCircle className="text-warning" size={20} />
            التحديات
          </h3>
          <ul className="space-y-3">
            {[
              'معدلات بطالة مرتفعة',
              'تفاوت في مستويات التنمية الإقليمية',
              'محدودية التمويل والاستثمارات الأجنبية',
              'تأثر بالأوضاع الاقتصادية العامة',
            ].map((challenge, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-warning mt-2 flex-shrink-0" />
                <span className="text-text-secondary">{challenge}</span>
              </motion.li>
            ))}
          </ul>
        </Card>
      </motion.div>
    </motion.div>
  );
};
