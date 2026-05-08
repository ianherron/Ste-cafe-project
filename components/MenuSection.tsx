'use client';

import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { ease } from '@/lib/easing';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease, delay: i * 0.07 },
  }),
};

const listVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function MenuSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(t.menu.categories[0].id);

  const activeCategory = t.menu.categories.find((c) => c.id === activeId) ?? t.menu.categories[0];

  return (
    <section
      id="menu"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 100% 0%, #4a2c1a22 0%, transparent 50%),
          linear-gradient(180deg, #1C1008 0%, #0e0906 100%)
        `,
      }}
    >
      {/* Background texture mark */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 font-serif text-cream/[0.025] select-none pointer-events-none leading-none pr-8 hidden lg:block"
        style={{ fontSize: 'clamp(8rem, 16vw, 18rem)' }}
        aria-hidden="true"
      >
        Menú
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="mb-14 md:mb-20">
          <motion.p
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="text-gold/60 text-xs tracking-[0.3em] uppercase font-body mb-4"
          >
            — Stecafe
          </motion.p>
          <motion.h2
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="font-serif text-cream leading-tight"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
          >
            {t.menu.title}
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-16">

          {/* Category tabs */}
          <motion.div
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 no-scrollbar"
          >
            {t.menu.categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveId(cat.id)}
                className={`relative flex-shrink-0 text-left px-5 py-4 rounded-xl font-body text-sm tracking-wide transition-all duration-300 ${
                  activeId === cat.id
                    ? 'bg-cream text-espresso'
                    : 'text-cream/45 hover:text-cream/75 hover:bg-cream/5'
                }`}
              >
                {activeId === cat.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-cream"
                    style={{ zIndex: -1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 40 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            ))}
          </motion.div>

          {/* Menu items */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              variants={listVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid sm:grid-cols-2 gap-px bg-cream/5 rounded-2xl overflow-hidden"
            >
              {activeCategory.items.map((item, i) => (
                <motion.div
                  key={i}
                  variants={itemVariants}
                  className="group bg-espresso/40 backdrop-blur-sm p-6 md:p-8 hover:bg-bark/80 transition-colors duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-serif text-cream text-lg md:text-xl leading-tight group-hover:text-gold-light transition-colors duration-300">
                      {item.name}
                    </h3>
                    <span className="font-body text-mushroom text-sm flex-shrink-0 pt-1">
                      {item.price}
                    </span>
                  </div>
                  <p className="font-body text-cream/45 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
