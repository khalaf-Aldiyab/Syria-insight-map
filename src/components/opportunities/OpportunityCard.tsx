import React from 'react';
import { motion } from 'framer-motion';
import { Heart, TrendingUp, DollarSign, AlertCircle, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { useAppStore } from '../../store/useAppStore';
import { showToast } from '../ui/Toast';

interface OpportunityCardProps {
  opportunity: any;
  onViewDetails?: (id: string) => void;
}

export const OpportunityCard: React.FC<OpportunityCardProps> = ({
  opportunity,
  onViewDetails,
}) => {
  const { savedOpportunities, toggleSaveOpportunity, addPoints } = useAppStore();
  const isSaved = savedOpportunities.includes(opportunity.id);

  const handleSave = () => {
    toggleSaveOpportunity(opportunity.id);
    if (!isSaved) {
      addPoints(20);
      showToast.success('تم حفظ الفرصة! +20 نقطة');
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'success';
      case 'Medium':
        return 'warning';
      case 'High':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-secondary-emerald/20 to-accent-gold/10 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <Card className="relative cursor-pointer border border-white/10 hover:border-secondary-emerald/40 overflow-hidden card-hover">
        {/* Gradient Border Effect */}
        <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-secondary-emerald/10 via-transparent to-accent-gold/10" />

        <div className="space-y-5 relative z-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <motion.h3
                initial={{ opacity: 0.8 }}
                whileHover={{ opacity: 1 }}
                className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-secondary-emerald mb-2"
              >
                {opportunity.title}
              </motion.h3>
              <p className="text-text-secondary text-sm line-clamp-2 group-hover:text-text-secondary/80 transition-colors">
                {opportunity.description}
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.25, rotate: 10 }}
              whileTap={{ scale: 0.85 }}
              onClick={handleSave}
              className="ml-2 flex-shrink-0"
            >
              <div className={`relative transition-all ${isSaved ? 'animate-pulse' : ''}`}>
                <Heart
                  size={24}
                  className={`transition-all ${
                    isSaved
                      ? 'fill-danger text-danger'
                      : 'text-text-secondary hover:text-danger'
                  }`}
                />
                {isSaved && (
                  <Sparkles size={14} className="absolute -top-2 -right-2 text-accent-gold animate-spin" />
                )}
              </div>
            </motion.button>
          </div>

          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <Badge variant="primary" size="sm">
              🏢 {opportunity.sector}
            </Badge>
            <Badge variant={getRiskColor(opportunity.risk)} size="sm">
              {opportunity.risk === 'Low' ? '✓ منخفضة'
                : opportunity.risk === 'Medium' ? '⚠ متوسطة' : '⚡ عالية'} المخاطر
            </Badge>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-3 py-4 px-4 rounded-2xl bg-gradient-to-br from-secondary-emerald/5 to-accent-gold/5 border border-white/5">
            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              className="space-y-1 text-center"
            >
              <div className="flex items-center justify-center gap-1 text-secondary-emerald">
                <TrendingUp size={18} />
              </div>
              <p className="font-bold text-lg bg-clip-text text-transparent bg-gradient-to-r from-secondary-emerald to-accent-gold">
                {opportunity.roi}%
              </p>
              <span className="text-xs text-text-secondary">العائد</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              className="space-y-1 text-center border-l border-r border-white/10"
            >
              <div className="flex items-center justify-center gap-1 text-accent-gold">
                <DollarSign size={18} />
              </div>
              <p className="font-bold text-lg text-accent-gold">
                ${(opportunity.capitalMin / 1000).toFixed(0)}K
              </p>
              <span className="text-xs text-text-secondary">الرأس مال</span>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.08, y: -5 }}
              className="space-y-1 text-center"
            >
              <div className="flex items-center justify-center gap-1 text-accent-cyan">
                <AlertCircle size={18} />
              </div>
              <p className="font-bold text-lg text-accent-cyan">
                {opportunity.breakEvenMonths}
              </p>
              <span className="text-xs text-text-secondary">أشهر للتعادل</span>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0.7, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="pt-3 border-t border-white/10"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onViewDetails?.(opportunity.id)}
              className="w-full text-secondary-emerald hover:bg-gradient-to-r hover:from-secondary-emerald/10 hover:to-accent-gold/10 font-bold transition-all"
            >
              عرض التفاصيل ✨
            </Button>
          </motion.div>
        </div>
      </Card>
    </motion.div>
  );
};
