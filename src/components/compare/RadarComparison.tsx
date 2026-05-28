import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, Tooltip, ResponsiveContainer } from 'recharts';

interface RadarComparisonProps {
  governorates: any[];
}

export const RadarComparison: React.FC<RadarComparisonProps> = ({ governorates }) => {
  if (governorates.length < 2) return null;

  const [gov1, gov2] = governorates;

  const data = [
    {
      metric: 'التنمية',
      [gov1.name]: gov1.developmentIndex,
      [gov2.name]: gov2.developmentIndex,
    },
    {
      metric: 'الفرص',
      [gov1.name]: gov1.opportunityDensity,
      [gov2.name]: gov2.opportunityDensity,
    },
    {
      metric: 'السكان',
      [gov1.name]: (gov1.population / 30000),
      [gov2.name]: (gov2.population / 30000),
    },
    {
      metric: 'الموارد',
      [gov1.name]: (gov1.resources?.length || 0) * 25,
      [gov2.name]: (gov2.resources?.length || 0) * 25,
    },
    {
      metric: 'الاستثمار',
      [gov1.name]: 100 - gov1.unemployment,
      [gov2.name]: 100 - gov2.unemployment,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <Card className="p-6" hoverable={false}>
        <h3 className="text-2xl font-bold text-text-primary mb-6">مقارنة الرادار</h3>
        <ResponsiveContainer width="100%" height={400}>
          <RadarChart data={data}>
            <PolarGrid stroke="#2a3a3a" />
            <PolarAngleAxis
              dataKey="metric"
              stroke="#8899aa"
              tick={{ fill: '#8899aa', fontSize: 12 }}
            />
            <PolarRadiusAxis stroke="#8899aa" />
            <Radar
              name={gov1.name}
              dataKey={gov1.name}
              stroke="#10B981"
              fill="#10B981"
              fillOpacity={0.5}
            />
            <Radar
              name={gov2.name}
              dataKey={gov2.name}
              stroke="#F59E0B"
              fill="#F59E0B"
              fillOpacity={0.5}
            />
            <Legend />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1a2a2a',
                border: '1px solid #10B981',
                borderRadius: '8px',
              }}
              labelStyle={{ color: '#10B981' }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-secondary-emerald" />
            <div>
              <p className="text-text-secondary text-sm">{gov1.name}</p>
              <p className="font-bold text-text-primary">{gov1.nameEn}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-accent-gold" />
            <div>
              <p className="text-text-secondary text-sm">{gov2.name}</p>
              <p className="font-bold text-text-primary">{gov2.nameEn}</p>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};
