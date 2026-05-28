import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Zap, TrendingUp, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { bounceAnimation } from '../../utils/animations';

export const Hero: React.FC = () => {
  const [subtitleIndex, setSubtitleIndex] = useState(0);

  const subtitles = [
    'استكشف فرص الاستثمار في سوريا',
    'منصة ذكية لتحليل البيانات',
    'رؤى شاملة عن الاقتصاد السوري',
    'ابنِ مستقبل سوريا معنا',
  ];

  const features = [
    { icon: Zap, label: 'سريع جداً', color: 'text-accent-gold' },
    { icon: TrendingUp, label: 'دقيق', color: 'text-secondary-emerald' },
    { icon: Sparkles, label: 'ذكي', color: 'text-accent-cyan' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setSubtitleIndex((prev) => (prev + 1) % subtitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Orbs */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ duration: 2 }}
        className="absolute inset-0 -z-10"
      >
        <motion.div
          animate={{ x: [0, 100, 0], y: [0, 50, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="absolute top-10 left-10 w-96 h-96 bg-secondary-emerald rounded-full mix-blend-screen filter blur-3xl opacity-30"
        />
        <motion.div
          animate={{ x: [0, -80, 0], y: [0, 80, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 right-20 w-80 h-80 bg-accent-gold rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />
        <motion.div
          animate={{ x: [0, 50, 0], y: [0, -100, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-20 left-1/3 w-96 h-96 bg-accent-purple rounded-full mix-blend-screen filter blur-3xl opacity-20"
        />
      </motion.div>

      {/* Content */}
      <div className="container-responsive text-center space-y-12 relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-secondary-emerald/10 to-accent-gold/10 border border-secondary-emerald/40 rounded-full backdrop-blur-md hover:border-secondary-emerald/60 transition-all"
        >
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2.5 h-2.5 bg-secondary-emerald rounded-full"
          />
          <span className="text-secondary-emerald text-sm font-bold tracking-wide">🚀 الآن: منصة متطورة</span>
        </motion.div>

        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="space-y-6"
        >
          <h1 className="text-6xl tablet:text-7xl laptop:text-8xl font-black leading-tight text-gradient neon-text">
            Syria Insight<br/>Map
          </h1>
          <p className="text-xl laptop:text-2xl text-text-secondary font-light tracking-wide">
            منصة استثمار تفاعلية متقدمة
          </p>
        </motion.div>

        {/* Rotating Subtitle with Enhanced Animation */}
        <motion.div
          key={subtitleIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.5 }}
          className="min-h-14 flex items-center justify-center"
        >
          <p className="text-xl laptop:text-2xl bg-clip-text text-transparent bg-gradient-to-r from-secondary-emerald via-accent-gold to-accent-cyan font-bold">
            {subtitles[subtitleIndex]}
          </p>
        </motion.div>

        {/* Feature Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -5 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-white/5 to-white/10 border border-white/20 backdrop-blur-md"
            >
              <feature.icon className={`w-4 h-4 ${feature.color}`} />
              <span className="text-sm font-semibold text-text-primary">{feature.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col tablet:flex-row gap-4 justify-center items-center pt-8"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-secondary-emerald via-accent-gold to-secondary-emerald rounded-xl blur-lg opacity-60 group-hover:opacity-100 transition-all duration-300 animate-pulse" />
            <Button
              variant="primary"
              size="lg"
              className="relative px-8 py-3 text-lg font-bold btn-glow"
              onClick={() => {
                const element = document.querySelector('main');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              ✨ ابدأ الاستكشاف
            </Button>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button variant="secondary" size="lg" className="px-8 py-3 text-lg font-bold">
              📊 عرض الفرص
            </Button>
          </motion.div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-lg text-text-secondary leading-relaxed">
            اكتشف أفضل الفرص الاستثمارية في جميع محافظات سوريا من خلال تحليلات ذكية وبيانات دقيقة وفوائد حقيقية
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        {...bounceAnimation}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="text-secondary-emerald" size={28} strokeWidth={2.5} />
        </motion.div>
      </motion.div>
    </section>
  );
};
