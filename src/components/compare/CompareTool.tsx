import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { GovernorateSelector } from './GovernorateSelector';
import { ComparisonView } from './ComparisonView';
import { RadarComparison } from './RadarComparison';
import mockData from '../../data/mockData.json';

interface CompareToolProps {
  mode: 'side-by-side' | 'radar';
}

export const CompareTool: React.FC<CompareToolProps> = ({ mode }) => {
  const [selectedGovernorates, setSelectedGovernorates] = useState<string[]>([
    mockData.governorates[0]?.id || '',
    mockData.governorates[1]?.id || '',
  ]);

  const selectedData = useMemo(() => {
    return selectedGovernorates
      .map((id) => mockData.governorates.find((gov) => gov.id === id))
      .filter(Boolean);
  }, [selectedGovernorates]);

  const handleSelectGovernorate = (id: string, index: number) => {
    const newSelected = [...selectedGovernorates];
    newSelected[index] = id;
    setSelectedGovernorates(newSelected);
  };

  return (
    <div className="space-y-8">
      {/* Governorate Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 tablet:grid-cols-2 gap-6"
      >
        {[0, 1].map((index) => (
          <GovernorateSelector
            key={index}
            selectedId={selectedGovernorates[index]}
            onSelect={(id) => handleSelectGovernorate(id, index)}
            excludeIds={selectedGovernorates.filter((_, i) => i !== index)}
          />
        ))}
      </motion.div>

      {/* Comparison View */}
      {selectedData.length === 2 && (
        <>
          {mode === 'side-by-side' && <ComparisonView governorates={selectedData} />}
          {mode === 'radar' && <RadarComparison governorates={selectedData} />}
        </>
      )}

      {selectedData.length < 2 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="text-center py-12">
            <p className="text-text-secondary text-lg">
              يرجى اختيار محافظتين للمقارنة بينهما
            </p>
          </Card>
        </motion.div>
      )}
    </div>
  );
};
