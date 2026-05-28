import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { OpportunityCard } from '../opportunities/OpportunityCard';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface SearchResultsProps {
  results: any[];
  isLoading?: boolean;
  type?: 'all' | 'governorate' | 'opportunity';
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  results = [],
  isLoading = false,
  type = 'all',
}) => {
  if (isLoading) {
    return (
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="space-y-4"
      >
        {[...Array(3)].map((_, i) => (
          <motion.div key={i} variants={staggerItem}>
            <Card>
              <div className="animate-pulse space-y-4">
                <div className="h-6 bg-surface-dark rounded w-3/4" />
                <div className="h-4 bg-surface-dark rounded w-full" />
                <div className="h-4 bg-surface-dark rounded w-1/2" />
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    );
  }

  if (results.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card className="text-center py-12">
          <p className="text-text-secondary text-lg">لم يتم العثور على نتائج</p>
          <p className="text-text-secondary/50 text-sm mt-2">حاول البحث عن شيء آخر</p>
        </Card>
      </motion.div>
    );
  }

  const governorateResults = results.filter((r) => r.type === 'governorate');
  const opportunityResults = results.filter((r) => r.type === 'opportunity');

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      {/* Governorate Results */}
      {(type === 'all' || type === 'governorate') && governorateResults.length > 0 && (
        <motion.div variants={staggerItem} className="space-y-4">
          <h3 className="text-xl font-bold text-text-primary">المحافظات</h3>
          <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
            {governorateResults.map((result) => (
              <Card key={result.data.id}>
                <div className="space-y-2">
                  <h4 className="text-lg font-bold text-text-primary">{result.data.name}</h4>
                  <p className="text-text-secondary text-sm">{result.data.nameEn}</p>
                  <div className="flex gap-4 pt-2 text-xs">
                    <span className="text-text-secondary">
                      السكان: {(result.data.population / 1000).toFixed(0)}K
                    </span>
                    <span className="text-text-secondary">
                      الفرص: {result.data.opportunities?.length || 0}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      )}

      {/* Opportunity Results */}
      {(type === 'all' || type === 'opportunity') && opportunityResults.length > 0 && (
        <motion.div variants={staggerItem} className="space-y-4">
          <h3 className="text-xl font-bold text-text-primary">الفرص الاستثمارية</h3>
          <div className="grid grid-cols-1 laptop:grid-cols-2 gap-6">
            {opportunityResults.map((result) => (
              <OpportunityCard key={result.data.id} opportunity={result.data} />
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};
