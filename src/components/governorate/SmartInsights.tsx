import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Lightbulb, TrendingUp, BarChart3 } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface SmartInsightsProps {
  governorate: any;
}

export const SmartInsights: React.FC<SmartInsightsProps> = ({ governorate }) => {
  const insights = governorate.insights || [];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      {/* Main Insights */}
      <motion.div variants={staggerItem} className="space-y-4">
        <h3 className="text-2xl font-bold text-text-primary flex items-center gap-2">
          <Lightbulb className="text-secondary-emerald" size={28} />
          رؤى ذكية
        </h3>
        <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
          {insights.map((insight: string, i: number) => (
            <motion.div
              key={i}
              variants={staggerItem}
              whileHover={{ scale: 1.02 }}
            >
              <Card>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary-emerald/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-secondary-emerald font-bold">{i + 1}</span>
                  </div>
                  <p className="text-text-secondary leading-relaxed">{insight}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Investment Recommendations */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <TrendingUp className="text-accent-gold" size={24} />
            توصيات الاستثمار
          </h3>
          <div className="space-y-3">
            {[
              'التركيز على القطاعات ذات الإمكانيات العالية والطلب المتزايد',
              'الاستثمار في تطوير البنية التحتية والموارد البشرية',
              'البحث عن شراكات استراتيجية مع الكيانات المحلية',
              'الاهتمام بالاستدامة والمسؤولية الاجتماعية',
            ].map((recommendation, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-3 p-3 bg-accent-gold/10 rounded-lg border border-accent-gold/30"
              >
                <span className="text-accent-gold font-bold flex-shrink-0">✓</span>
                <span className="text-text-secondary">{recommendation}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Risk Assessment */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <BarChart3 className="text-danger" size={24} />
            تقييم المخاطر
          </h3>
          <div className="space-y-4">
            {[
              { risk: 'مخاطر سياسية واقتصادية', level: 'مرتفعة' },
              { risk: 'تقلبات أسعار الصرف', level: 'متوسطة' },
              { risk: 'تغييرات تنظيمية', level: 'متوسطة' },
              { risk: 'مخاطر السوق والمنافسة', level: 'منخفضة' },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 bg-surface-dark rounded-lg"
              >
                <span className="text-text-secondary">{item.risk}</span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    item.level === 'مرتفعة'
                      ? 'bg-danger/20 text-danger'
                      : item.level === 'متوسطة'
                        ? 'bg-warning/20 text-warning'
                        : 'bg-success/20 text-success'
                  }`}
                >
                  {item.level}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};
