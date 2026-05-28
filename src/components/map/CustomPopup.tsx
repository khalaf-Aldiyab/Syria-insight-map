import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { TrendingUp, Users } from 'lucide-react';

interface CustomPopupProps {
  governorate: any;
  onViewDetails?: (id: string) => void;
}

export const CustomPopup: React.FC<CustomPopupProps> = ({ governorate, onViewDetails }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Card className="p-4 max-w-xs">
        <div className="space-y-3">
          <div>
            <h3 className="font-bold text-text-primary">{governorate.name}</h3>
            <p className="text-xs text-text-secondary">{governorate.nameEn}</p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex items-center gap-1">
              <Users size={14} className="text-secondary-emerald" />
              <span className="text-text-secondary">
                {(governorate.population / 1000).toFixed(0)}K
              </span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp size={14} className="text-accent-gold" />
              <span className="text-text-secondary">
                {governorate.developmentIndex}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {governorate.resources?.slice(0, 2).map((resource: any) => (
              <Badge key={resource.id} variant="primary" size="sm">
                {resource.name}
              </Badge>
            ))}
          </div>

          {onViewDetails && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onViewDetails(governorate.id)}
              className="w-full py-1 bg-secondary-emerald hover:bg-secondary-emerald/90 text-white rounded text-xs font-medium transition-all"
            >
              عرض التفاصيل
            </motion.button>
          )}
        </div>
      </Card>
    </motion.div>
  );
};
