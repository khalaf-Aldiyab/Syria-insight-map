import React from 'react';
import { motion } from 'framer-motion';
import { Map, TrendingUp, Zap, Users, Brain, Lock } from 'lucide-react';
import { Card } from '../ui/Card';
import { staggerContainer, staggerItem } from '../../utils/animations';

const features = [
  {
    icon: Map,
    title: 'خريطة تفاعلية',
    description: 'استكشف البيانات على خريطة سوريا التفاعلية بكل سهولة',
  },
  {
    icon: TrendingUp,
    title: 'تحليلات متقدمة',
    description: 'احصل على رؤى عميقة حول الفرص الاستثمارية والعائد المتوقع',
  },
  {
    icon: Zap,
    title: 'بيانات فورية',
    description: 'احصل على أحدث المعلومات والإحصائيات بشكل حقيقي',
  },
  {
    icon: Users,
    title: 'مجتمع نشط',
    description: 'تواصل مع المستثمرين والمحللين في المنصة',
  },
  {
    icon: Brain,
    title: 'مساعد ذكي',
    description: 'احصل على توصيات شخصية من مساعد ذكي مدعوم بالذكاء الاصطناعي',
  },
  {
    icon: Lock,
    title: 'أمان عالي',
    description: 'بيانات آمنة وخصوصية محمية بأعلى معايير الأمان',
  },
];

export const Features: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl laptop:text-5xl font-bold text-gradient mb-4">
            الميزات الرئيسية
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            منصة متكاملة توفر كل ما تحتاجه للاستثمار بذكاء في سوريا
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-6"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={staggerItem}>
                <Card hoverable className="h-full">
                  <div className="space-y-4">
                    <motion.div
                      whileHover={{ rotate: 10, scale: 1.1 }}
                      className="w-14 h-14 rounded-xl bg-secondary-emerald/20 flex items-center justify-center"
                    >
                      <Icon className="text-secondary-emerald" size={28} />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-text-primary mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-text-secondary leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 laptop:grid-cols-4 gap-6 mt-20"
        >
          {[
            { number: '14', label: 'محافظة سورية' },
            { number: '342+', label: 'فرصة استثمارية' },
            { number: '23.8%', label: 'عائد متوسط' },
            { number: '6.4M', label: 'نسمة' },
          ].map((stat, i) => (
            <Card key={i} className="text-center">
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
              >
                <p className="text-3xl laptop:text-4xl font-bold text-gradient mb-2">
                  {stat.number}
                </p>
                <p className="text-text-secondary">{stat.label}</p>
              </motion.div>
            </Card>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
