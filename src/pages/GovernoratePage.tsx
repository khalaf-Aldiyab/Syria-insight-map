import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card } from '../components/ui/Card';
import { GovernorateHeader } from '../components/governorate/GovernorateHeader';
import { OverviewTab } from '../components/governorate/OverviewTab';
import { OpportunitiesTab } from '../components/governorate/OpportunitiesTab';
import { ResourcesTab } from '../components/governorate/ResourcesTab';
import { SWOTAnalysis } from '../components/governorate/SWOTAnalysis';
import { SmartInsights } from '../components/governorate/SmartInsights';
import mockData from '../data/mockData.json';
import { fadeInUp } from '../utils/animations';

type TabType = 'overview' | 'opportunities' | 'resources' | 'swot' | 'insights';

export const GovernoratePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const governorate = useMemo(() => {
    return mockData.governorates.find((gov) => gov.id === id);
  }, [id]);

  if (!governorate) {
    return (
      <div className="container-responsive py-12">
        <Card className="text-center py-12">
          <h2 className="text-2xl font-bold text-text-primary mb-2">
            المحافظة غير موجودة
          </h2>
          <p className="text-text-secondary">
            عذراً، لم نتمكن من العثور على المحافظة المطلوبة
          </p>
        </Card>
      </div>
    );
  }

  const tabs = [
    { id: 'overview' as TabType, label: 'نظرة عامة', icon: '📊' },
    { id: 'opportunities' as TabType, label: 'الفرص', icon: '⭐' },
    { id: 'resources' as TabType, label: 'الموارد', icon: '🏭' },
    { id: 'swot' as TabType, label: 'تحليل SWOT', icon: '🎯' },
    { id: 'insights' as TabType, label: 'رؤى ذكية', icon: '💡' },
  ];

  return (
    <div className="py-12">
      <div className="container-responsive">
        {/* Header */}
        <GovernorateHeader governorate={governorate} />

        {/* Tabs */}
        <motion.div
          {...fadeInUp}
          transition={{ delay: 0.2 }}
          className="mt-8 mb-8"
        >
          <div className="flex flex-wrap gap-2 border-b border-text-secondary/10 pb-4">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-secondary-emerald text-white'
                    : 'bg-surface-card text-text-secondary hover:bg-surface-card/80'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && <OverviewTab governorate={governorate} />}
          {activeTab === 'opportunities' && <OpportunitiesTab governorate={governorate} />}
          {activeTab === 'resources' && <ResourcesTab governorate={governorate} />}
          {activeTab === 'swot' && <SWOTAnalysis governorate={governorate} />}
          {activeTab === 'insights' && <SmartInsights governorate={governorate} />}
        </motion.div>
      </div>
    </div>
  );
};
