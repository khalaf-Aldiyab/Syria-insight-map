import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

interface ChartsProps {
  timeframe?: 'week' | 'month' | 'year';
}

export const Charts: React.FC<ChartsProps> = () => {
  // Sample data for different timeframes
  const lineChartData = [
    { name: 'يناير', opportunities: 12, investments: 4 },
    { name: 'فبراير', opportunities: 19, investments: 3 },
    { name: 'مارس', opportunities: 15, investments: 8 },
    { name: 'أبريل', opportunities: 22, investments: 12 },
    { name: 'مايو', opportunities: 18, investments: 10 },
    { name: 'يونيو', opportunities: 25, investments: 15 },
  ];

  const barChartData = [
    { sector: 'التكنولوجيا', opportunities: 25 },
    { sector: 'الزراعة', opportunities: 18 },
    { sector: 'الصناعة', opportunities: 22 },
    { sector: 'السياحة', opportunities: 15 },
    { sector: 'الخدمات', opportunities: 20 },
  ];

  const pieData = [
    { name: 'منخفضة', value: 35, color: '#10B981' },
    { name: 'متوسطة', value: 45, color: '#F59E0B' },
    { name: 'عالية', value: 20, color: '#EF4444' },
  ];

  return (
    <div className="space-y-8">
      {/* Line Chart - Opportunities Trend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="p-6" hoverable={false}>
          <h3 className="text-xl font-bold text-text-primary mb-6">اتجاهات الفرص</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData}>
              <CartesianGrid stroke="#2a3a3a" />
              <XAxis stroke="#8899aa" tick={{ fill: '#8899aa' }} />
              <YAxis stroke="#8899aa" tick={{ fill: '#8899aa' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a2a2a',
                  border: '1px solid #10B981',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="opportunities"
                stroke="#10B981"
                strokeWidth={2}
                dot={{ fill: '#10B981' }}
                name="الفرص"
              />
              <Line
                type="monotone"
                dataKey="investments"
                stroke="#F59E0B"
                strokeWidth={2}
                dot={{ fill: '#F59E0B' }}
                name="الاستثمارات"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 laptop:grid-cols-2 gap-8">
        {/* Bar Chart - By Sector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="p-6" hoverable={false}>
            <h3 className="text-xl font-bold text-text-primary mb-6">الفرص حسب القطاع</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid stroke="#2a3a3a" />
                <XAxis stroke="#8899aa" tick={{ fill: '#8899aa' }} angle={-45} height={80} />
                <YAxis stroke="#8899aa" tick={{ fill: '#8899aa' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a2a2a',
                    border: '1px solid #10B981',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="opportunities" fill="#10B981" name="الفرص" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Pie Chart - Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <Card className="p-6" hoverable={false}>
            <h3 className="text-xl font-bold text-text-primary mb-6">توزيع المخاطر</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a2a2a',
                    border: '1px solid #10B981',
                    borderRadius: '8px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};
