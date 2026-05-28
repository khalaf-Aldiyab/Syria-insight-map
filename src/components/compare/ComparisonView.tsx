import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { TrendingUp, Users, Target, AlertCircle } from 'lucide-react';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface ComparisonViewProps {
  governorates: any[];
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({ governorates }) => {
  if (governorates.length < 2) return null;

  const [gov1, gov2] = governorates;

  const metrics = [
    {
      label: 'السكان',
      icon: Users,
      value1: (gov1.population / 1000000).toFixed(2) + 'M',
      value2: (gov2.population / 1000000).toFixed(2) + 'M',
      better: gov1.population > gov2.population ? 0 : 1,
    },
    {
      label: 'مؤشر التنمية',
      icon: TrendingUp,
      value1: gov1.developmentIndex + '%',
      value2: gov2.developmentIndex + '%',
      better: gov1.developmentIndex > gov2.developmentIndex ? 0 : 1,
    },
    {
      label: 'كثافة الفرص',
      icon: Target,
      value1: gov1.opportunityDensity + '%',
      value2: gov2.opportunityDensity + '%',
      better: gov1.opportunityDensity > gov2.opportunityDensity ? 0 : 1,
    },
    {
      label: 'البطالة',
      icon: AlertCircle,
      value1: gov1.unemployment + '%',
      value2: gov2.unemployment + '%',
      better: gov1.unemployment < gov2.unemployment ? 0 : 1,
    },
  ];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {metrics.map((metric, i) => {
        const Icon = metric.icon;
        return (
          <motion.div key={i} variants={staggerItem}>
            <Card>
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <Icon className="text-secondary-emerald" size={20} />
                  <h3 className="text-lg font-bold text-text-primary">{metric.label}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`p-4 rounded-lg transition-all ${
                      metric.better === 0
                        ? 'bg-secondary-emerald/20 border-2 border-secondary-emerald'
                        : 'bg-surface-dark'
                    }`}
                  >
                    <p className="text-text-secondary text-sm mb-2">{gov1.name}</p>
                    <p className="text-2xl font-bold text-text-primary">{metric.value1}</p>
                    {metric.better === 0 && (
                      <p className="text-xs text-secondary-emerald mt-2">✓ الأفضل</p>
                    )}
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className={`p-4 rounded-lg transition-all ${
                      metric.better === 1
                        ? 'bg-secondary-emerald/20 border-2 border-secondary-emerald'
                        : 'bg-surface-dark'
                    }`}
                  >
                    <p className="text-text-secondary text-sm mb-2">{gov2.name}</p>
                    <p className="text-2xl font-bold text-text-primary">{metric.value2}</p>
                    {metric.better === 1 && (
                      <p className="text-xs text-secondary-emerald mt-2">✓ الأفضل</p>
                    )}
                  </motion.div>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
};
