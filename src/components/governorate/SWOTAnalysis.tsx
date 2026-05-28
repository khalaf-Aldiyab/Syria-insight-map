import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { CheckCircle, AlertTriangle, Lightbulb, Eye } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface SWOTAnalysisProps {
  governorate: any;
}

export const SWOTAnalysis: React.FC<SWOTAnalysisProps> = ({ governorate }) => {
  const swot = governorate.swot || {
    strengths: [],
    weaknesses: [],
    opportunities: [],
    threats: [],
  };

  const swotCategories = [
    {
      title: 'نقاط القوة',
      icon: CheckCircle,
      items: swot.strengths,
      color: 'success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'نقاط الضعف',
      icon: AlertTriangle,
      items: swot.weaknesses,
      color: 'danger',
      bgColor: 'bg-danger/10',
    },
    {
      title: 'الفرص',
      icon: Lightbulb,
      items: swot.opportunities,
      color: 'primary',
      bgColor: 'bg-secondary-emerald/10',
    },
    {
      title: 'التهديدات',
      icon: Eye,
      items: swot.threats,
      color: 'warning',
      bgColor: 'bg-warning/10',
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <motion.div variants={staggerItem} className="grid grid-cols-1 laptop:grid-cols-2 gap-6">
        {swotCategories.map((category, categoryIndex) => {
          const Icon = category.icon;
          const colorClasses = {
            success: 'text-success',
            danger: 'text-danger',
            primary: 'text-secondary-emerald',
            warning: 'text-warning',
          };

          return (
            <motion.div key={categoryIndex} variants={staggerItem}>
              <Card className={category.bgColor}>
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
                    <Icon className={colorClasses[category.color as keyof typeof colorClasses]} size={24} />
                    {category.title}
                  </h3>

                  <div className="space-y-2">
                    {category.items && category.items.length > 0 ? (
                      category.items.map((item: string, itemIndex: number) => (
                        <motion.div
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: itemIndex * 0.05 }}
                          className="flex items-start gap-3 p-2 rounded-lg bg-surface-card/50"
                        >
                          <span
                            className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                              category.color === 'success'
                                ? 'bg-success'
                                : category.color === 'danger'
                                  ? 'bg-danger'
                                  : category.color === 'primary'
                                    ? 'bg-secondary-emerald'
                                    : 'bg-warning'
                            }`}
                          />
                          <span className="text-text-secondary text-sm leading-relaxed">{item}</span>
                        </motion.div>
                      ))
                    ) : (
                      <p className="text-text-secondary text-sm italic">لا توجد عناصر</p>
                    )}
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Summary */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-xl font-bold text-text-primary mb-4">ملخص التحليل</h3>
          <p className="text-text-secondary leading-relaxed">
            تحليل SWOT يوفر رؤية شاملة للوضع الاستراتيجي للمحافظة، مما يساعد المستثمرين على اتخاذ قرارات استثمارية
            مستنيرة. يجب أخذ جميع العوامل بعين الاعتبار عند تقييم الفرص الاستثمارية.
          </p>
        </Card>
      </motion.div>
    </motion.div>
  );
};
