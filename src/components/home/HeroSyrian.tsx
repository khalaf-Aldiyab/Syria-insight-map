/**
 * 🎨 Hero Component - Enhanced with Syrian Design System
 * Hero Section with animations and responsive design
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, MapPin, TrendingUp, Target } from 'lucide-react';
import syrianAnimations from '../../utils/animations.config';

export const HeroSyrian: React.FC = () => {
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  const subtitles = [
    'بيانات دقيقة • رؤى ذكية',
    'من دمشق إلى حلب',
    'نحو تنمية مستدامة',
    'استثمر في المستقبل',
  ];

  const stats = [
    { value: '14', label: 'محافظة', icon: MapPin },
    { value: '1,240+', label: 'فرصة', icon: Target },
    { value: '23.5%', label: 'متوسط ROI', icon: TrendingUp },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-earth-sky pt-32 pb-20">
      {/* Decorative Background Patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10 Q35 15 30 20 Q25 15 30 10' stroke='%236B7C3F' stroke-width='1' fill='none'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat'
        }} />
      </div>

      {/* Animated Background Elements */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(107,124,63,0.2), transparent)'
        }}
        animate={{
          y: [0, -30, 0],
          x: [0, 20, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        className="absolute bottom-10 right-5 w-80 h-80 rounded-full"
        style={{ 
          background: 'radial-gradient(circle, rgba(214,138,59,0.15), transparent)'
        }}
        animate={{
          y: [0, 30, 0],
          x: [0, -30, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main Content */}
      <div className="container relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center space-y-8"
          initial="initial"
          animate="animate"
          variants={{
            initial: { opacity: 0 },
            animate: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
              },
            },
          }}
        >
          {/* Ornamental Header */}
          <motion.div
            className="flex items-center justify-center gap-4 mb-6"
            variants={syrianAnimations.staggerItem}
          >
            <div className="h-[2px] w-16 bg-gradient-to-l from-olive-400 to-transparent" />
            <span className="text-wheat-600 text-xl">✦</span>
            <div className="h-[2px] w-16 bg-gradient-to-r from-olive-400 to-transparent" />
          </motion.div>

          {/* Main Title */}
          <motion.div
            variants={syrianAnimations.staggerItem}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-olive-800 font-display tracking-wide">
              منصة دف
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl text-earth-700 font-heading font-light">
              استكشف الفرص، ابنِ المستقبل
            </p>
          </motion.div>

          {/* Rotating Subtitle */}
          <motion.div
            key={subtitleIndex}
            className="h-16 flex items-center justify-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-lg md:text-xl lg:text-2xl text-sky-600 font-body">
              {subtitles[subtitleIndex]}
            </p>
          </motion.div>

          {/* Call-to-Action Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
            variants={syrianAnimations.staggerItem}
          >
            <motion.button
              className="btn-syrian-primary px-8 py-4 text-base md:text-lg"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>استكشف الخريطة</span>
              <span className="ml-2">🗺️</span>
            </motion.button>

            <motion.button
              className="btn-syrian-secondary px-8 py-4 text-base md:text-lg"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              تعرف أكثر
            </motion.button>
          </motion.div>

          {/* Stats Cards */}
          <motion.div
            className="mt-16 pt-12 border-t-2 border-olive-200"
            variants={syrianAnimations.staggerItem}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex flex-col items-center p-6 rounded-lg bg-white bg-opacity-60 backdrop-blur-sm border border-olive-100 hover:border-olive-300 transition-all"
                    whileHover={{ y: -4 }}
                  >
                    <Icon className="w-8 h-8 text-olive-600 mb-3" />
                    <div className="text-3xl md:text-4xl font-bold text-olive-700 font-heading">
                      {stat.value}
                    </div>
                    <div className="text-sm md:text-base text-text-secondary mt-2">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-sm text-earth-700 font-body">تصفح للأسفل</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-olive-600"
        >
          <ArrowDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSyrian;
