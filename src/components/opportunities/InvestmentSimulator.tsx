import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Calendar, Target } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { showToast } from '../ui/Toast';

interface InvestmentSimulatorProps {
  onClose?: () => void;
}

export const InvestmentSimulator: React.FC<InvestmentSimulatorProps> = ({ onClose }) => {
  const [initialInvestment, setInitialInvestment] = useState(50000);
  const [monthlyReturn, setMonthlyReturn] = useState(2);
  const [months, setMonths] = useState(12);

  // Calculate compound interest
  const finalAmount = initialInvestment * Math.pow(1 + monthlyReturn / 100, months);
  const totalReturn = finalAmount - initialInvestment;
  const annualROI = Math.pow(1 + monthlyReturn / 100, 12) - 1;

  const handleExport = () => {
    showToast.success('تم تحميل النتائج بنجاح!');
  };

  return (
    <Card className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-text-primary">محاكاة الاستثمار</h3>
        {onClose && (
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            ✕
          </button>
        )}
      </div>

      {/* Input Controls */}
      <div className="grid grid-cols-1 tablet:grid-cols-3 gap-6">
        {/* Initial Investment */}
        <motion.div whileHover={{ scale: 1.02 }} className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
            <DollarSign size={18} className="text-secondary-emerald" />
            الاستثمار الأولي
          </label>
          <input
            type="number"
            min="10000"
            max="1000000"
            step="10000"
            value={initialInvestment}
            onChange={(e) => setInitialInvestment(Number(e.target.value))}
            className="w-full px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50 transition-colors"
          />
          <p className="text-xs text-text-secondary">
            ${(initialInvestment / 1000).toFixed(0)}K
          </p>
        </motion.div>

        {/* Monthly Return */}
        <motion.div whileHover={{ scale: 1.02 }} className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
            <TrendingUp size={18} className="text-accent-gold" />
            العائد الشهري (%)
          </label>
          <input
            type="number"
            min="0"
            max="20"
            step="0.5"
            value={monthlyReturn}
            onChange={(e) => setMonthlyReturn(Number(e.target.value))}
            className="w-full px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50 transition-colors"
          />
          <p className="text-xs text-text-secondary">
            {monthlyReturn}% شهرياً
          </p>
        </motion.div>

        {/* Time Period */}
        <motion.div whileHover={{ scale: 1.02 }} className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-semibold text-text-secondary">
            <Calendar size={18} className="text-secondary-emerald" />
            الفترة الزمنية (أشهر)
          </label>
          <input
            type="number"
            min="1"
            max="120"
            step="1"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            className="w-full px-4 py-2 bg-surface-card border border-text-secondary/20 rounded-lg text-text-primary focus:outline-none focus:border-secondary-emerald/50 transition-colors"
          />
          <p className="text-xs text-text-secondary">
            {(months / 12).toFixed(1)} سنة
          </p>
        </motion.div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-4 gap-4 pt-8 border-t border-text-secondary/10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <p className="text-text-secondary text-sm">المبلغ الأولي</p>
          <p className="text-2xl font-bold text-text-primary">
            ${(initialInvestment / 1000).toFixed(0)}K
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-2"
        >
          <p className="text-text-secondary text-sm">الربح الإجمالي</p>
          <p className="text-2xl font-bold text-secondary-emerald">
            +${(totalReturn / 1000).toFixed(0)}K
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2"
        >
          <p className="text-text-secondary text-sm">المبلغ النهائي</p>
          <p className="text-2xl font-bold text-text-primary">
            ${(finalAmount / 1000).toFixed(0)}K
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-2"
        >
          <p className="text-text-secondary text-sm">العائد السنوي</p>
          <p className="text-2xl font-bold text-accent-gold">
            {(annualROI * 100).toFixed(1)}%
          </p>
        </motion.div>
      </div>

      {/* Chart */}
      <div className="pt-8 border-t border-text-secondary/10 space-y-4">
        <h4 className="font-bold text-text-primary flex items-center gap-2">
          <Target size={20} className="text-secondary-emerald" />
          مسار النمو
        </h4>
        <div className="bg-surface-card p-4 rounded-lg">
          <div className="flex items-center justify-between h-48">
            {Array.from({ length: Math.min(months, 12) }).map((_, i) => {
              const m = Math.floor((i + 1) * (months / Math.min(months, 12)));
              const amount = initialInvestment * Math.pow(1 + monthlyReturn / 100, m);
              const percentage = (amount / finalAmount) * 100;

              return (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${percentage}%` }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  className="flex-1 bg-gradient-to-t from-secondary-emerald to-secondary-emerald/50 rounded-t mx-1 relative group"
                >
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block">
                    <div className="bg-surface-dark border border-text-secondary/30 px-2 py-1 rounded text-xs whitespace-nowrap text-text-primary">
                      ${(amount / 1000).toFixed(0)}K
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-4">
            <span>الشهر 1</span>
            <span>الشهر {Math.min(months, 12)}</span>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div className="flex gap-4">
        <Button
          variant="primary"
          className="flex-1"
          onClick={handleExport}
        >
          تحميل النتائج
        </Button>
        {onClose && (
          <Button variant="secondary" className="flex-1" onClick={onClose}>
            إغلاق
          </Button>
        )}
      </div>
    </Card>
  );
};
