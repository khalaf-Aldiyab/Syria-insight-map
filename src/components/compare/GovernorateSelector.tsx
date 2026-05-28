import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import mockData from '../../data/mockData.json';

interface GovernorateselectorProps {
  selectedId: string;
  onSelect: (id: string) => void;
  excludeIds?: string[];
}

export const GovernorateSelector: React.FC<GovernorateselectorProps> = ({
  selectedId,
  onSelect,
  excludeIds = [],
}) => {
  const availableGovernorates = mockData.governorates.filter(
    (gov) => !excludeIds.includes(gov.id)
  );

  const selected = mockData.governorates.find((gov) => gov.id === selectedId);

  return (
    <Card className="space-y-4">
      {selected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h3 className="text-xl font-bold text-text-primary">{selected.name}</h3>
          <p className="text-text-secondary text-sm">{selected.nameEn}</p>
          <div className="grid grid-cols-2 gap-2 pt-2">
            <div className="p-2 bg-surface-dark rounded">
              <p className="text-xs text-text-secondary">السكان</p>
              <p className="font-bold text-text-primary">
                {(selected.population / 1000).toFixed(0)}K
              </p>
            </div>
            <div className="p-2 bg-surface-dark rounded">
              <p className="text-xs text-text-secondary">الفرص</p>
              <p className="font-bold text-text-primary">
                {selected.opportunities?.length || 0}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      <div className="space-y-2">
        <label className="text-sm font-semibold text-text-secondary block">
          اختر محافظة
        </label>
        <div className="max-h-64 overflow-y-auto space-y-2">
          {availableGovernorates.map((gov) => (
            <motion.button
              key={gov.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(gov.id)}
              className={`w-full text-right p-3 rounded-lg transition-all ${
                selectedId === gov.id
                  ? 'bg-secondary-emerald text-white'
                  : 'bg-surface-dark text-text-primary hover:bg-surface-dark/80'
              }`}
            >
              <p className="font-medium">{gov.name}</p>
              <p className="text-xs opacity-75">{gov.nameEn}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </Card>
  );
};
