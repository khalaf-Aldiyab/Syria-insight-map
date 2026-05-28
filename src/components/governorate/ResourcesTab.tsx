import React from 'react';
import { motion } from 'framer-motion';
import { Card } from '../ui/Card';
import { Building2, Briefcase } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { staggerContainer, staggerItem } from '../../utils/animations';

interface ResourcesTabProps {
  governorate: any;
}

export const ResourcesTab: React.FC<ResourcesTabProps> = ({ governorate }) => {
  const resources = governorate.resources || [];

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="space-y-8"
    >
      {/* Resources Overview */}
      <motion.div variants={staggerItem} className="space-y-4">
        <h3 className="text-2xl font-bold text-text-primary">الموارد الرئيسية</h3>
        <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-4">
          {resources.map((resource: any, index: number) => (
            <motion.div
              key={resource.id}
              variants={staggerItem}
              whileHover={{ scale: 1.05 }}
            >
              <Card>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-text-secondary text-sm mb-1">{resource.nameEn}</p>
                      <h4 className="text-xl font-bold text-text-primary">{resource.name}</h4>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-secondary-emerald/20 flex items-center justify-center">
                      <Building2 className="text-secondary-emerald" size={20} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-text-secondary text-sm">قوة المورد</span>
                      <span className="font-bold text-secondary-emerald">{resource.weight}%</span>
                    </div>
                    <div className="w-full h-2 bg-surface-dark rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${resource.weight}%` }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-secondary-emerald to-accent-gold"
                      />
                    </div>
                  </div>

                  <Badge variant="primary" size="sm">
                    {resource.opportunities} فرصة
                  </Badge>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Infrastructure */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <Building2 className="text-secondary-emerald" size={24} />
            البنية التحتية
          </h3>
          <div className="grid grid-cols-1 tablet:grid-cols-2 gap-4">
            {[
              { name: 'الطرق والنقل', status: 'متطور' },
              { name: 'الكهرباء والطاقة', status: 'جيد' },
              { name: 'المياه والصرف', status: 'متوسط' },
              { name: 'الاتصالات', status: 'ممتاز' },
            ].map((infrastructure, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between p-3 bg-surface-dark rounded-lg"
              >
                <span className="text-text-primary">{infrastructure.name}</span>
                <Badge variant="success" size="sm">{infrastructure.status}</Badge>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Industrial Base */}
      <motion.div variants={staggerItem}>
        <Card>
          <h3 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
            <Briefcase className="text-accent-gold" size={24} />
            القاعدة الصناعية
          </h3>
          <div className="space-y-3">
            {[
              'صناعات خفيفة ومتوسطة متنوعة',
              'مناطق صناعية منظمة ومزودة بالخدمات',
              'قطاع زراعي نشط ومتطور',
              'خدمات تجارية وتسويقية متقدمة',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3 p-3 bg-surface-dark rounded-lg"
              >
                <div className="w-2 h-2 rounded-full bg-accent-gold flex-shrink-0" />
                <span className="text-text-secondary">{item}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};
