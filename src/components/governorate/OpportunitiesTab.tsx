import React from 'react';
import { motion } from 'framer-motion';
import { OpportunityCard } from '../opportunities/OpportunityCard';
import { Card } from '../ui/Card';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface OpportunitiesTabProps {
  governorate: any;
}

export const OpportunitiesTab: React.FC<OpportunitiesTabProps> = ({ governorate }) => {
  const opportunities = governorate.opportunities || [];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      <motion.div variants={staggerItem}>
        <h3 className="text-2xl font-bold text-text-primary mb-4">
          الفرص الاستثمارية ({opportunities.length})
        </h3>
      </motion.div>

      {opportunities.length > 0 ? (
        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-1 laptop:grid-cols-2 gap-6"
        >
          {opportunities.map((opportunity: any) => (
            <motion.div key={opportunity.id} variants={staggerItem}>
              <OpportunityCard opportunity={opportunity} />
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <motion.div variants={staggerItem}>
          <Card className="text-center py-12">
            <p className="text-text-secondary text-lg">لا توجد فرص استثمارية مسجلة حالياً</p>
          </Card>
        </motion.div>
      )}
    </motion.div>
  );
};
