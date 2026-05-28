import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from 'recharts';

interface OpportunityRadarProps {
  governorate?: string;
}

export const OpportunityRadar: React.FC<OpportunityRadarProps> = ({ governorate }) => {
  const data = [
    { category: 'التنمية', value: 78 },
    { category: 'الفرص', value: 82 },
    { category: 'الموارد', value: 75 },
    { category: 'الاستثمار', value: 70 },
    { category: 'البنية التحتية', value: 80 },
    { category: 'القوى العاملة', value: 85 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="p-6" hoverable={false}>
        <h3 className="text-xl font-bold text-text-primary mb-6">
          مؤشرات الفرص {governorate && `- ${governorate}`}
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data}>
            <PolarGrid stroke="#2a3a3a" />
            <PolarAngleAxis
              dataKey="category"
              stroke="#8899aa"
              tick={{ fill: '#8899aa', fontSize: 12 }}
            />
            <PolarRadiusAxis stroke="#8899aa" />
            <Radar
              name="المؤشرات"
              dataKey="value"
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.6}
            />
          </RadarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="mt-6 pt-6 border-t border-text-secondary/10">
          <p className="text-text-secondary text-sm">
            المخطط يوضح مؤشرات الفرص المختلفة للمنطقة المختارة على مقياس من 0-100
          </p>
        </div>
      </Card>
    </motion.div>
  );
};
