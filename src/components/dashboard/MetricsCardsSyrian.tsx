/**
 * 🎨 Metrics Cards Component - Syrian Design System
 * Display key statistics with animations
 */

import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Zap, MapPin } from 'lucide-react';
import syrianAnimations from '../../utils/animations.config';

interface MetricCard {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  description?: string;
  color: 'olive' | 'wheat' | 'earth' | 'sky';
}

const colorMap = {
  olive: {
    bg: 'bg-olive-50',
    border: 'border-olive-200',
    text: 'text-olive-700',
    icon: 'bg-olive-100',
    stat: 'text-olive-700',
  },
  wheat: {
    bg: 'bg-wheat-50',
    border: 'border-wheat-200',
    text: 'text-wheat-700',
    icon: 'bg-wheat-100',
    stat: 'text-wheat-700',
  },
  earth: {
    bg: 'bg-earth-50',
    border: 'border-earth-200',
    text: 'text-earth-700',
    icon: 'bg-earth-100',
    stat: 'text-earth-700',
  },
  sky: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    text: 'text-sky-700',
    icon: 'bg-sky-100',
    stat: 'text-sky-700',
  },
};

export const MetricsCards: React.FC = () => {
  const metrics: MetricCard[] = [
    {
      label: 'إجمالي الفرص',
      value: '1,240',
      icon: <TrendingUp className="w-6 h-6" />,
      trend: '+15%',
      trendUp: true,
      description: 'في آخر 30 يوم',
      color: 'olive',
    },
    {
      label: 'المحافظات',
      value: '14',
      icon: <MapPin className="w-6 h-6" />,
      trend: '+2',
      trendUp: true,
      description: 'محافظة سورية',
      color: 'wheat',
    },
    {
      label: 'متوسط ROI',
      value: '23.5%',
      icon: <Zap className="w-6 h-6" />,
      trend: '+5%',
      trendUp: true,
      description: 'العائد على الاستثمار',
      color: 'sky',
    },
    {
      label: 'مستخدم نشط',
      value: '12K',
      icon: <Users className="w-6 h-6" />,
      trend: '+8.2%',
      trendUp: true,
      description: 'في المنصة',
      color: 'earth',
    },
  ];

  return (
    <section className="py-20 px-6 bg-bg-secondary">
      <div className="container mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-12 bg-olive-400" />
            <span className="text-wheat-600 font-display text-lg">✦</span>
            <div className="h-[1px] w-12 bg-olive-400" />
          </div>

          <h2 className="heading-secondary mb-4">الإحصائيات الرئيسية</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            بيانات حية تعكس نمو منصة دف والاهتمام المتزايد بفرص الاستثمار السوري
          </p>
        </motion.div>

        {/* Metrics Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          initial="initial"
          whileInView="animate"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
              },
            },
          }}
          viewport={{ once: true }}
        >
          {metrics.map((metric, index) => {
            const colors = colorMap[metric.color];

            return (
              <motion.div
                key={index}
                className={`${colors.bg} ${colors.border} border-2 rounded-xl p-6 transition-all duration-300`}
                variants={syrianAnimations.staggerItem}
                whileHover={{
                  y: -8,
                  boxShadow: '0 12px 24px rgba(107, 124, 63, 0.15)',
                }}
              >
                {/* Icon */}
                <div
                  className={`${colors.icon} w-12 h-12 rounded-lg flex items-center justify-center ${colors.text} mb-4`}
                >
                  {metric.icon}
                </div>

                {/* Label */}
                <h3 className="text-sm font-semibold text-text-secondary mb-2">
                  {metric.label}
                </h3>

                {/* Value */}
                <div className="flex items-end justify-between mb-4">
                  <div className={`text-3xl md:text-4xl font-bold font-heading ${colors.stat}`}>
                    {metric.value}
                  </div>
                  {metric.trend && (
                    <div
                      className={`flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full ${
                        metric.trendUp
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {metric.trendUp ? '▲' : '▼'} {metric.trend}
                    </div>
                  )}
                </div>

                {/* Description */}
                {metric.description && (
                  <p className="text-xs text-text-tertiary">
                    {metric.description}
                  </p>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom Accent Line */}
        <motion.div
          className="mt-16 h-[2px] bg-gradient-to-r from-transparent via-olive-400 to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
      </div>
    </section>
  );
};

export default MetricsCards;
