import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Target, Zap } from 'lucide-react';
import { Card } from '../ui/Card';
import { staggerContainer, staggerItem } from '../../utils/animations';
import mockData from '../../data/mockData.json';

const AnimatedNumber: React.FC<{ value: number; decimals?: number }> = ({
  value,
  decimals = 0,
}) => {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {value.toLocaleString('ar-SA', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
    </motion.span>
  );
};

export const MetricsCards: React.FC = () => {
  const metrics = [
    {
      icon: Users,
      label: 'إجمالي السكان',
      value: mockData.metrics.totalPopulation,
      suffix: '',
      color: 'text-secondary-emerald',
      bgColor: 'bg-secondary-emerald/10',
    },
    {
      icon: Target,
      label: 'فرص استثمارية',
      value: mockData.metrics.totalOpportunities,
      suffix: '',
      color: 'text-accent-gold',
      bgColor: 'bg-accent-gold/10',
    },
    {
      icon: TrendingUp,
      label: 'متوسط العائد',
      value: mockData.metrics.averageROI,
      suffix: '%',
      color: 'text-secondary-emerald',
      bgColor: 'bg-secondary-emerald/10',
    },
    {
      icon: Zap,
      label: 'معدل النمو',
      value: mockData.metrics.growthRate,
      suffix: '%',
      color: 'text-accent-gold',
      bgColor: 'bg-accent-gold/10',
    },
  ];

  return (
    <section className="py-16">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-4xl laptop:text-5xl font-bold text-gradient mb-4">
            الإحصائيات الرئيسية
          </h2>
          <p className="text-text-secondary text-lg">
            نظرة سريعة على أرقام الاقتصاد السوري
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-4 gap-6"
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div key={index} variants={staggerItem}>
                <Card>
                  <div className="space-y-4">
                    <motion.div
                      className={`w-12 h-12 rounded-lg ${metric.bgColor} flex items-center justify-center`}
                      whileHover={{ scale: 1.1 }}
                    >
                      <Icon className={metric.color} size={24} />
                    </motion.div>

                    <div>
                      <p className="text-text-secondary text-sm mb-2">{metric.label}</p>
                      <p className={`text-3xl font-bold ${metric.color}`}>
                        <AnimatedNumber
                          value={metric.value}
                          decimals={metric.suffix === '%' ? 1 : 0}
                        />
                        {metric.suffix}
                      </p>
                    </div>

                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="flex items-center gap-1 text-secondary-emerald text-sm"
                    >
                      <TrendingUp size={16} />
                      <span>+2.5% من الشهر الماضي</span>
                    </motion.div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
