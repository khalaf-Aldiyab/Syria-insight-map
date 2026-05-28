import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'حول المنصة',
      links: ['عن SIM', 'المميزات', 'كيف يعمل'],
    },
    {
      title: 'الموارد',
      links: ['المدونة', 'التوثيق', 'API'],
    },
    {
      title: 'قانوني',
      links: ['سياسة الخصوصية', 'شروط الاستخدام', 'الاتصال'],
    },
  ];

  const socialLinks = [
    { icon: Github, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Mail, href: '#' },
  ];

  return (
    <footer className="glass-heavy border-t border-text-secondary/10 mt-20">
      <div className="container-responsive">
        <div className="grid grid-cols-1 tablet:grid-cols-4 gap-8 py-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-2xl font-bold text-gradient">🗺️ Syria Insight Map</h3>
            <p className="text-text-secondary text-sm">
              منصة تفاعلية لاستكشاف فرص الاستثمار في سوريا
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="p-2 bg-surface-card hover:bg-secondary-emerald/20 rounded-lg transition-colors"
                >
                  <link.icon size={18} className="text-text-secondary hover:text-secondary-emerald" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Sections */}
          {footerLinks.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="space-y-4"
            >
              <h4 className="text-text-primary font-semibold">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      className="text-text-secondary hover:text-secondary-emerald transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="border-t border-text-secondary/10 py-6 flex flex-col tablet:flex-row items-center justify-between gap-4"
        >
          <p className="text-text-secondary text-sm text-center tablet:text-right">
            &copy; {currentYear} Syria Insight Map. جميع الحقوق محفوظة.
          </p>
          <p className="text-text-secondary text-sm">
            مصنوع بـ ❤️ من أجل سوريا
          </p>
        </motion.div>
      </div>
    </footer>
  );
};
