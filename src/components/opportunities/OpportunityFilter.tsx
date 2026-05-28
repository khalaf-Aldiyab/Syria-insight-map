import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';


interface FilterState {
  sector: string;
  risk: string;
  minROI: number;
  maxCapital: number;
}

interface OpportunityFilterProps {
  onFilterChange: (filters: FilterState) => void;
  sectors: string[];
}

export const OpportunityFilter: React.FC<OpportunityFilterProps> = ({
  onFilterChange,
  sectors,
}) => {
  const [filters, setFilters] = React.useState<FilterState>({
    sector: 'الكل',
    risk: 'الكل',
    minROI: 0,
    maxCapital: 1000000,
  });

  const handleSectorChange = (sector: string) => {
    const newFilters = { ...filters, sector };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleRiskChange = (risk: string) => {
    const newFilters = { ...filters, risk };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleROIChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newFilters = { ...filters, minROI: Number(e.target.value) };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <Card className="sticky top-24 h-fit">
      <div className="space-y-6">
        <h3 className="text-lg font-bold text-text-primary">الفلاتر</h3>

        {/* Sector Filter */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-text-secondary">
            القطاع
          </label>
          <div className="space-y-2">
            {['الكل', ...sectors].map((sector) => (
              <motion.label
                key={sector}
                whileHover={{ x: 5 }}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="sector"
                  value={sector}
                  checked={filters.sector === sector}
                  onChange={() => handleSectorChange(sector)}
                  className="w-4 h-4 cursor-pointer accent-secondary-emerald"
                />
                <span className="text-text-secondary group-hover:text-text-primary transition-colors">
                  {sector}
                </span>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Risk Filter */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-text-secondary">
            مستوى المخاطرة
          </label>
          <div className="flex flex-wrap gap-2">
            {['الكل', 'Low', 'Medium', 'High'].map((risk) => (
              <motion.button
                key={risk}
                whileHover={{ scale: 1.05 }}
                onClick={() => handleRiskChange(risk)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-all ${
                  filters.risk === risk
                    ? 'bg-secondary-emerald text-white'
                    : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
                }`}
              >
                {risk === 'Low' ? 'منخفضة'
                  : risk === 'Medium' ? 'متوسطة'
                  : risk === 'High' ? 'عالية'
                  : 'الكل'}
              </motion.button>
            ))}
          </div>
        </div>

        {/* ROI Slider */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-text-secondary">
            الحد الأدنى للعائد: {filters.minROI}%
          </label>
          <input
            type="range"
            min="0"
            max="50"
            value={filters.minROI}
            onChange={handleROIChange}
            className="w-full h-2 bg-surface-card rounded-lg cursor-pointer accent-secondary-emerald"
          />
        </div>

        {/* Capital Slider */}
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-text-secondary">
            الحد الأقصى للرأس مال: ${(filters.maxCapital / 1000).toFixed(0)}K
          </label>
          <input
            type="range"
            min="50000"
            max="1000000"
            step="50000"
            value={filters.maxCapital}
            onChange={(e) => {
              const newFilters = { ...filters, maxCapital: Number(e.target.value) };
              setFilters(newFilters);
              onFilterChange(newFilters);
            }}
            className="w-full h-2 bg-surface-card rounded-lg cursor-pointer accent-secondary-emerald"
          />
        </div>

        {/* Reset Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            const newFilters = {
              sector: 'الكل',
              risk: 'الكل',
              minROI: 0,
              maxCapital: 1000000,
            };
            setFilters(newFilters);
            onFilterChange(newFilters);
          }}
          className="w-full py-2 bg-surface-card hover:bg-surface-card/80 text-text-secondary rounded-lg transition-colors"
        >
          إعادة تعيين
        </motion.button>
      </div>
    </Card>
  );
};
