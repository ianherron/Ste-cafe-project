'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from './LanguageProvider';

export default function Navbar() {
  const { t } = useLanguage();
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 80], ['rgba(28,16,8,0)', 'rgba(28,16,8,0.92)']);
  const blur = useTransform(scrollY, [0, 80], ['blur(0px)', 'blur(12px)']);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{ backgroundColor: bg, backdropFilter: blur }}
    >
      <nav className="max-w-7xl mx-auto px-8 md:px-16 h-16 flex items-center justify-between">
        {/* Logo */}
        <motion.a
          href="#hero"
          className="font-serif text-cream text-xl tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Stecafe
        </motion.a>

        {/* Links */}
        <motion.div
          className="hidden md:flex items-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          {(['menu', 'about', 'hours'] as const).map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="font-body text-cream/50 text-xs tracking-[0.2em] uppercase hover:text-cream transition-colors duration-300 link-underline"
            >
              {t.nav[key]}
            </a>
          ))}
        </motion.div>
      </nav>
    </motion.header>
  );
}
