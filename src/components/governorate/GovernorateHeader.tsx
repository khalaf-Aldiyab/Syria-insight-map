import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, TrendingUp, Target } from 'lucide-react';

interface GovernorateHeaderProps {
  governorate: any;
}

export const GovernorateHeader: React.FC<GovernorateHeaderProps> = ({ governorate }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Cover Image */}
      {governorate.coverImage && (
        <div className="relative h-80 rounded-2xl overflow-hidden">
          <img
            src={governorate.coverImage}
            alt={governorate.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://via.placeholder.com/1200x400?text=' + governorate.name;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark to-transparent" />
        </div>
      )}

      {/* Title and Basic Info */}
      <div className="space-y-6">
        <div>
          <h1 className="text-5xl laptop:text-6xl font-bold text-text-primary mb-2">
            {governorate.name}
          </h1>
          <p className="text-2xl text-text-secondary">{governorate.nameEn}</p>
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 tablet:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-text-secondary">
              <Users size={18} className="text-secondary-emerald" />
              <span className="text-sm">السكان</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">
              {(governorate.population / 1000000).toFixed(2)}M
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-text-secondary">
              <MapPin size={18} className="text-secondary-emerald" />
              <span className="text-sm">المساحة</span>
            </div>
            <p className="text-2xl font-bold text-text-primary">
              {governorate.area.toLocaleString()} كم²
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-text-secondary">
              <TrendingUp size={18} className="text-accent-gold" />
              <span className="text-sm">مؤشر التنمية</span>
            </div>
            <p className="text-2xl font-bold text-accent-gold">
              {governorate.developmentIndex}%
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-text-secondary">
              <Target size={18} className="text-secondary-emerald" />
              <span className="text-sm">كثافة الفرص</span>
            </div>
            <p className="text-2xl font-bold text-secondary-emerald">
              {governorate.opportunityDensity}%
            </p>
          </motion.div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 tablet:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="p-4 bg-danger/20 border border-danger/50 rounded-lg"
        >
          <p className="text-text-secondary text-sm mb-1">معدل البطالة</p>
          <p className="text-2xl font-bold text-danger">
            {governorate.unemployment}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 }}
          className="p-4 bg-warning/20 border border-warning/50 rounded-lg"
        >
          <p className="text-text-secondary text-sm mb-1">مؤشر الفقر</p>
          <p className="text-2xl font-bold text-warning">
            {governorate.povertyIndex}%
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7 }}
          className="p-4 bg-secondary-emerald/20 border border-secondary-emerald/50 rounded-lg"
        >
          <p className="text-text-secondary text-sm mb-1">عدد الفرص</p>
          <p className="text-2xl font-bold text-secondary-emerald">
            {governorate.opportunities?.length || 0}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
