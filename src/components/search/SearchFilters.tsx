import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';


interface SearchFiltersProps {
  onFilterChange?: (filters: any) => void;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({ onFilterChange }) => {
  const [selectedType, setSelectedType] = React.useState<'all' | 'governorate' | 'opportunity'>('all');
  const [selectedSector, setSelectedSector] = React.useState('all');

  const sectors = ['Tech', 'Agriculture', 'Manufacturing', 'Services', 'Tourism'];

  React.useEffect(() => {
    onFilterChange?.({ type: selectedType, sector: selectedSector });
  }, [selectedType, selectedSector, onFilterChange]);

  return (
    <Card className="space-y-6">
      <h3 className="text-lg font-bold text-text-primary">الفلاتر</h3>

      {/* Type Filter */}
      <div className="space-y-3">
        <label className="block text-sm font-semibold text-text-secondary">نوع البحث</label>
        <div className="flex flex-wrap gap-2">
          {['all', 'governorate', 'opportunity'].map((type) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              onClick={() => setSelectedType(type as any)}
              className={`px-4 py-2 rounded-lg transition-all font-medium ${
                selectedType === type
                  ? 'bg-secondary-emerald text-white'
                  : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
              }`}
            >
              {type === 'all' ? 'الكل' : type === 'governorate' ? 'محافظات' : 'فرص'}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Sector Filter */}
      {selectedType !== 'governorate' && (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-text-secondary">القطاع</label>
          <div className="space-y-2">
            {['all', ...sectors].map((sector) => (
              <motion.label
                key={sector}
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="sector"
                  value={sector}
                  checked={selectedSector === sector}
                  onChange={() => setSelectedSector(sector)}
                  className="w-4 h-4 cursor-pointer accent-secondary-emerald"
                />
                <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                  {sector === 'all' ? 'الكل' : sector}
                </span>
              </motion.label>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};
