'use client';

import { useLanguage } from './LanguageProvider';
import { motion } from 'framer-motion';

export default function LanguageToggle() {
  const { lang, toggle } = useLanguage();

  return (
    <motion.button
      onClick={toggle}
      className="fixed top-6 right-6 z-50 flex items-center gap-0 rounded-full overflow-hidden border border-cream/20 backdrop-blur-sm bg-espresso/60 text-cream text-xs tracking-widest font-body uppercase select-none"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      aria-label="Toggle language"
    >
      <span
        className={`px-3 py-2 transition-all duration-300 ${
          lang === 'es'
            ? 'bg-gold text-espresso font-semibold'
            : 'text-cream/60 hover:text-cream'
        }`}
      >
        ES
      </span>
      <span className="text-cream/20 text-[10px]">|</span>
      <span
        className={`px-3 py-2 transition-all duration-300 ${
          lang === 'en'
            ? 'bg-gold text-espresso font-semibold'
            : 'text-cream/60 hover:text-cream'
        }`}
      >
        EN
      </span>
    </motion.button>
  );
}
