import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { OpportunityCard } from './OpportunityCard';
import { Modal } from '../ui/Modal';
import { Card } from '../ui/Card';
import mockData from '../../data/mockData.json';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface FilterState {
  sector: string;
  risk: string;
  minROI: number;
  maxCapital: number;
}

interface OpportunityListProps {
  filters?: FilterState;
}

export const OpportunityList: React.FC<OpportunityListProps> = ({ filters }) => {
  const [selectedOpportunity, setSelectedOpportunity] = useState<any>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const opportunities = useMemo(() => {
    const allOpportunities: any[] = [];

    mockData.governorates.forEach((gov: any) => {
      (gov.opportunities || []).forEach((opp: any) => {
        allOpportunities.push({
          ...opp,
          governorateId: gov.id,
          governorateName: gov.name,
        });
      });
    });

    if (!filters) return allOpportunities;

    return allOpportunities.filter((opp) => {
      const sectorMatch = filters.sector === 'الكل' || opp.sector === filters.sector;
      const riskMatch = filters.risk === 'الكل' || opp.risk === filters.risk;
      const roiMatch = opp.roi >= filters.minROI;
      const capitalMatch = opp.capitalMin <= filters.maxCapital;

      return sectorMatch && riskMatch && roiMatch && capitalMatch;
    });
  }, [filters]);

  const handleViewDetails = (opportunityId: string) => {
    const opportunity = opportunities.find((opp) => opp.id === opportunityId);
    setSelectedOpportunity(opportunity);
    setIsDetailsOpen(true);
  };

  return (
    <>
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 laptop:grid-cols-2 gap-6"
      >
        {opportunities.length > 0 ? (
          opportunities.map((opportunity) => (
            <motion.div key={opportunity.id} variants={staggerItem}>
              <OpportunityCard
                opportunity={opportunity}
                onViewDetails={handleViewDetails}
              />
            </motion.div>
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="col-span-2"
          >
            <Card className="text-center py-12">
              <p className="text-text-secondary text-lg">
                لم نجد فرصاً تطابق معايير البحث. جرب تغيير الفلاتر
              </p>
            </Card>
          </motion.div>
        )}
      </motion.div>

      {/* Details Modal */}
      <Modal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        title={selectedOpportunity?.title}
        maxWidth="max-w-4xl"
      >
        {selectedOpportunity && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-text-secondary text-sm mb-1">المحافظة</p>
                <p className="text-lg font-bold text-text-primary">
                  {selectedOpportunity.governorateName}
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">القطاع</p>
                <p className="text-lg font-bold text-text-primary">
                  {selectedOpportunity.sector}
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">العائد المتوقع</p>
                <p className="text-lg font-bold text-secondary-emerald">
                  {selectedOpportunity.roi}%
                </p>
              </div>
              <div>
                <p className="text-text-secondary text-sm mb-1">مستوى المخاطرة</p>
                <p className="text-lg font-bold text-accent-gold">
                  {selectedOpportunity.risk}
                </p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-bold text-text-primary mb-2">الوصف</h3>
              <p className="text-text-secondary leading-relaxed">
                {selectedOpportunity.description}
              </p>
            </div>

            {/* Investment Details */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-surface-card p-4 rounded-lg">
                <p className="text-text-secondary text-sm mb-1">الحد الأدنى</p>
                <p className="text-xl font-bold text-text-primary">
                  ${(selectedOpportunity.capitalMin / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="bg-surface-card p-4 rounded-lg">
                <p className="text-text-secondary text-sm mb-1">الحد الأقصى</p>
                <p className="text-xl font-bold text-text-primary">
                  ${(selectedOpportunity.capitalMax / 1000).toFixed(0)}K
                </p>
              </div>
              <div className="bg-surface-card p-4 rounded-lg">
                <p className="text-text-secondary text-sm mb-1">التعادل</p>
                <p className="text-xl font-bold text-text-primary">
                  {selectedOpportunity.breakEvenMonths} شهر
                </p>
              </div>
            </div>

            {/* Employment Impact */}
            <div className="bg-secondary-emerald/10 border border-secondary-emerald/30 p-4 rounded-lg">
              <p className="text-secondary-emerald font-bold mb-2">
                تأثير التوظيف
              </p>
              <p className="text-text-primary">
                سيتم توظيف حوالي {selectedOpportunity.employmentImpact} شخص في المشروع
              </p>
            </div>

            {/* Tags */}
            {selectedOpportunity.tags && (
              <div>
                <p className="text-text-secondary text-sm mb-2">الكلمات المفتاحية</p>
                <div className="flex flex-wrap gap-2">
                  {selectedOpportunity.tags.map((tag: string, i: number) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary-emerald/20 text-secondary-emerald rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </>
  );
};
