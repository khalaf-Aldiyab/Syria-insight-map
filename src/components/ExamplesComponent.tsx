// Example Hero Component - مثال Hero مع النظام السوري الجديد

import React from 'react';
import { motion } from 'framer-motion';

export const HeroExample: React.FC = () => {
  return (
    <section className="hero-syrian">
      <div className="hero-background" />
      
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Top Ornament */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="text-wheat-600 text-2xl">✦</span>
            <div className="w-32 h-1 bg-gradient-to-r from-olive-400 via-wheat-400 to-olive-400" />
            <span className="text-wheat-600 text-2xl">✦</span>
          </div>

          {/* Title */}
          <h1 className="hero-title font-display">
            <span className="block">منصة دف</span>
            <span className="text-earth-700 text-3xl font-body mt-2">
              استكشف الفرص، ابنِ المستقبل
            </span>
          </h1>

          {/* Subtitle */}
          <div className="hero-subtitle mt-6">
            <p className="text-xl text-text-secondary mb-2">
              بيانات دقيقة • رؤى ذكية
            </p>
            <p className="text-lg text-text-tertiary">
              من دمشق إلى حلب، نحو تنمية مستدامة
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col tablet:flex-row items-center justify-center gap-4 my-10">
            <button className="btn-syrian-primary w-full tablet:w-auto">
              <span>استكشف الخريطة</span>
              <span>🗺️</span>
            </button>
            
            <button className="btn-syrian-secondary w-full tablet:w-auto">
              <span>تعرف أكثر</span>
            </button>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">14</span>
              <span className="stat-label">محافظة</span>
            </div>
            <div className="text-wheat-600">•</div>
            <div className="stat-item">
              <span className="stat-value">247</span>
              <span className="stat-label">قرية</span>
            </div>
            <div className="text-wheat-600">•</div>
            <div className="stat-item">
              <span className="stat-value">1,240+</span>
              <span className="stat-label">فرصة</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 flex flex-col items-center gap-2 text-olive-600"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <span className="text-2xl">◆</span>
        <span className="text-sm font-body">تصفح للأسفل</span>
      </motion.div>
    </section>
  );
};

// Example Stats Section
export const StatsDashboardExample: React.FC = () => {
  const stats = [
    {
      title: 'الفرص الاستثمارية',
      value: '1,240',
      icon: '💼',
      type: 'primary',
      trend: '+12%'
    },
    {
      title: 'المحافظات المغطاة',
      value: '14',
      icon: '🗺️',
      type: 'success',
      trend: '+100%'
    },
    {
      title: 'إجمالي الاستثمار',
      value: '$2.4B',
      icon: '💰',
      type: 'warning',
      trend: '+8.2%'
    },
    {
      title: 'عدد الشركاء',
      value: '340+',
      icon: '🤝',
      type: 'info',
      trend: '+25%'
    }
  ];

  return (
    <section className="py-16 bg-bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-olive-100 text-olive-700 rounded-full font-heading text-sm font-600 mb-4">
            <span>◆</span>
            <span>لمحة سريعة</span>
            <span>◆</span>
          </span>
          <h2 className="heading-primary text-4xl mb-4">الإحصائيات الرئيسية</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            تطور منصة دف خلال السنة الماضية في أرقام وإحصائيات حقيقية
          </p>
        </div>

        <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className={`stat-card ${stat.type}`}
            >
              <div className="stat-header">
                <div className="stat-icon">{stat.icon}</div>
                <div className={`stat-trend ${stat.trend.includes('-') ? 'trend-down' : 'trend-up'}`}>
                  {stat.trend}
                </div>
              </div>
              <div className="stat-big-number">{stat.value}</div>
              <div className="stat-label-text">{stat.title}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Example Opportunity Cards
export const OpportunitiesExample: React.FC = () => {
  const opportunities = [
    {
      title: 'مشروع تطوير زراعي متقدم',
      location: 'درعا',
      roi: '45',
      investment: '$500K',
      risk: 'low',
      tags: ['زراعة', 'تكنولوجيا']
    },
    {
      title: 'منصة تصدير عضوية',
      location: 'حمص',
      roi: '38',
      investment: '$750K',
      risk: 'medium',
      tags: ['تصدير', 'عضوي']
    },
    {
      title: 'مركز تدريب مهني',
      location: 'حلب',
      roi: '25',
      investment: '$1.2M',
      risk: 'low',
      tags: ['تعليم', 'تدريب']
    }
  ];

  return (
    <section className="py-16 bg-bg-primary">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="heading-primary text-4xl mb-4">الفرص البارزة</h2>
          <p className="text-text-secondary">استكشف أفضل الفرص الاستثمارية المتاحة</p>
        </div>

        <div className="grid grid-cols-1 tablet:grid-cols-2 laptop:grid-cols-3 gap-6">
          {opportunities.map((opp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="opportunity-card"
            >
              <div className="opportunity-roi-badge">
                <div className="roi-value">{opp.roi}%</div>
                <div className="roi-label">ROI</div>
              </div>

              <div className="opportunity-card-header">
                <div className="text-3xl mb-3">🚀</div>
                <h3 className="opportunity-title">{opp.title}</h3>
                <div className="opportunity-location">📍 {opp.location}</div>
              </div>

              <div className="opportunity-card-body">
                <div className="opportunity-metrics">
                  <div className="metric">
                    <div className="metric-label">الاستثمار المطلوب</div>
                    <div className="metric-value">{opp.investment}</div>
                  </div>
                  <div className="metric">
                    <div className="metric-label">مستوى المخاطرة</div>
                    <div className={`risk-badge risk-${opp.risk}`}>
                      {opp.risk === 'low' ? 'منخفضة' : opp.risk === 'medium' ? 'متوسطة' : 'عالية'}
                    </div>
                  </div>
                </div>

                <div className="opportunity-tags">
                  {opp.tags.map((tag, idx) => (
                    <span key={idx} className="tag">#{tag}</span>
                  ))}
                </div>

                <button className="btn-syrian-primary w-full">
                  اعرف المزيد
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Example Comparison Section
export const ComparisonExample: React.FC = () => {
  return (
    <section className="py-16 bg-bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="heading-primary text-4xl mb-4">مقارنة المحافظات</h2>
          <p className="text-text-secondary">
            قارن بين محافظتين لفهم الفرص بشكل أفضل
          </p>
        </div>

        <div className="grid grid-cols-1 laptop:grid-cols-2 gap-8">
          {/* Damascus Comparison Card */}
          <div className="comparison-card">
            <div className="comparison-title">دمشق</div>
            
            <div className="metrics-list">
              <div className="metric-row">
                <div className="metric-label-text">السكان</div>
                <div className="metric-value-text">2.5M</div>
              </div>
              
              <div className="metric-row">
                <div className="metric-label-text">معدل النمو</div>
                <div className="metric-value-text">+3.2%</div>
              </div>
              
              <div className="metric-row better">
                <div className="metric-label-text">البنية التحتية</div>
                <div className="metric-value-text">ممتازة</div>
              </div>
              
              <div className="metric-row">
                <div className="metric-label-text">الفرص المتاحة</div>
                <div className="metric-value-text">340+</div>
              </div>
            </div>
          </div>

          {/* Aleppo Comparison Card */}
          <div className="comparison-card">
            <div className="comparison-title">حلب</div>
            
            <div className="metrics-list">
              <div className="metric-row better">
                <div className="metric-label-text">السكان</div>
                <div className="metric-value-text">3.2M</div>
              </div>
              
              <div className="metric-row">
                <div className="metric-label-text">معدل النمو</div>
                <div className="metric-value-text">+2.8%</div>
              </div>
              
              <div className="metric-row">
                <div className="metric-label-text">البنية التحتية</div>
                <div className="metric-value-text">جيدة</div>
              </div>
              
              <div className="metric-row better">
                <div className="metric-label-text">الفرص المتاحة</div>
                <div className="metric-value-text">420+</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroExample;
