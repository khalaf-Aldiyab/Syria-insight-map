import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../../store/useAppStore';
import { NotificationCenter } from '../NotificationCenter';
import { LanguageSwitcher } from '../LanguageSwitcher';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { points, level } = useAppStore();

  const navLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'الفرص', href: '/opportunities' },
    { name: 'مقارنة', href: '/compare' },
    { name: 'التقارير', href: '/reports' },
    { name: 'الشركاء', href: '/partners' },
    { name: 'الأخبار', href: '/news' },
    { name: 'المنتدى', href: '/forum' },
    { name: 'البث المباشر', href: '/live-streams' },
    { name: 'الملف الشخصي', href: '/profile' },
  ];

  const progressPercentage = ((points % 100) / 100) * 100;

  return (
    <motion.nav
      initial={{ y: '-100%', opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="glass-heavy sticky top-0 z-40 border-b border-text-secondary/10"
    >
      <div className="container-responsive">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-2xl font-bold text-gradient"
            >
              🗺️ SIM
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden laptop:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href}>
                <motion.div
                  whileHover={{ color: '#10B981' }}
                  className="text-text-secondary hover:text-secondary-emerald transition-colors"
                >
                  {link.name}
                </motion.div>
              </Link>
            ))}
          </div>

          {/* User Stats */}
          <div className="hidden laptop:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div>
                <div className="text-sm text-text-secondary">المستوى {level}</div>
                <div className="w-24 h-2 bg-surface-card rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-secondary-emerald to-accent-gold"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
              <span className="text-text-primary font-bold">{points}</span>
            </div>

            <NotificationCenter />

            <LanguageSwitcher />

            <Link to="/profile">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="p-2 hover:bg-surface-card rounded-lg transition-colors"
              >
                <User size={20} className="text-text-secondary" />
              </motion.button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="laptop:hidden p-2"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="laptop:hidden pb-4 space-y-2"
          >
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href}>
                <motion.div
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-4 py-2 text-text-secondary hover:text-secondary-emerald hover:bg-surface-card rounded-lg transition-colors"
                >
                  {link.name}
                </motion.div>
              </Link>
            ))}
            <div className="px-4 py-2 text-text-secondary text-sm">
              المستوى {level} | {points} نقطة
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};
