import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap } from 'lucide-react';
import { OpportunityList } from '../components/opportunities/OpportunityList';
import { OpportunityFilter } from '../components/opportunities/OpportunityFilter';
import { InvestmentSimulator } from '../components/opportunities/InvestmentSimulator';
import { fadeInUp } from '../utils/animations';
import mockData from '../data/mockData.json';

interface FilterState {
  sector: string;
  risk: string;
  minROI: number;
  maxCapital: number;
}

export const OpportunitiesPage: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    sector: 'الكل',
    risk: 'الكل',
    minROI: 0,
    maxCapital: 1000000,
  });

  const [showSimulator, setShowSimulator] = useState(false);

  const sectors = useMemo(() => {
    const sectorsSet = new Set<string>();
    mockData.governorates.forEach((gov: any) => {
      (gov.opportunities || []).forEach((opp: any) => {
        if (opp.sector) sectorsSet.add(opp.sector);
      });
    });
    return Array.from(sectorsSet);
  }, []);

  return (
    <div className="py-12">
      <div className="container-responsive">
        {/* Header */}
        <motion.div
          {...fadeInUp}
          className="mb-12 space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-secondary-emerald/20 flex items-center justify-center">
              <Zap className="text-secondary-emerald" size={24} />
            </div>
            <div>
              <h1 className="text-4xl laptop:text-5xl font-bold text-gradient">
                الفرص الاستثمارية
              </h1>
              <p className="text-text-secondary text-lg">
                اكتشف أفضل الفرص الاستثمارية حسب معايرك الخاصة
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 laptop:grid-cols-4 gap-8 mb-12">
          {/* Sidebar Filter */}
          <div className="laptop:col-span-1">
            <OpportunityFilter
              onFilterChange={setFilters}
              sectors={sectors}
            />
          </div>

          {/* Opportunities List */}
          <div className="laptop:col-span-3">
            <OpportunityList filters={filters} />
          </div>
        </div>

        {/* Investment Simulator CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 pt-12 border-t border-text-secondary/10"
        >
          {!showSimulator ? (
            <div className="text-center space-y-6">
              <h2 className="text-3xl font-bold text-gradient">
                احسب عائد استثمارك
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                استخدم محاكاة الاستثمار لحساب العائد المتوقع لأي فرصة استثمارية
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowSimulator(true)}
                className="px-8 py-3 bg-secondary-emerald hover:bg-secondary-emerald/90 text-white rounded-lg font-medium transition-all"
              >
                فتح المحاكي
              </motion.button>
            </div>
          ) : (
            <InvestmentSimulator onClose={() => setShowSimulator(false)} />
          )}
        </motion.div>
      </div>
    </div>
  );
};
