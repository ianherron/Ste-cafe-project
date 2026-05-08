'use client';

import { motion, type Variants } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { ease } from '@/lib/easing';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease, delay: i * 0.12 },
  }),
};

function FlameIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M12 2c0 0-5 4-5 9a5 5 0 0010 0c0-5-5-9-5-9z"/>
      <path d="M12 12c0 0-2.5 2-2.5 4a2.5 2.5 0 005 0c0-2-2.5-4-2.5-4z"/>
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M11 20A7 7 0 0118 13V7a7 7 0 00-7 7v6z"/>
      <path d="M11 20c-1.333-2-2-4.333-2-7"/>
    </svg>
  );
}

function CupIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <path d="M18 8h1a4 4 0 010 8h-1"/>
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/>
      <line x1="6" y1="1" x2="6" y2="4"/>
      <line x1="10" y1="1" x2="10" y2="4"/>
      <line x1="14" y1="1" x2="14" y2="4"/>
    </svg>
  );
}

const iconMap: Record<string, React.FC> = {
  flame: FlameIcon,
  leaf: LeafIcon,
  cup: CupIcon,
};

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FDF8F0 0%, #F0E8DA 100%)' }}
    >
      {/* Large decorative background text */}
      <div
        className="absolute -top-6 left-0 font-serif text-espresso/[0.035] select-none pointer-events-none leading-none hidden lg:block"
        style={{ fontSize: 'clamp(8rem, 18vw, 20rem)' }}
        aria-hidden="true"
      >
        Café
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: title + paragraph */}
          <div>
            <motion.p
              custom={0}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="text-terracotta text-xs tracking-[0.3em] uppercase font-body mb-6"
            >
              — Stecafe
            </motion.p>

            <motion.h2
              custom={1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="font-serif text-espresso leading-tight mb-8"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              {t.about.title.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </motion.h2>

            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="font-body text-espresso/70 leading-relaxed text-base md:text-lg max-w-md"
            >
              {t.about.paragraph}
            </motion.p>

            {/* Decorative line */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="mt-10 flex items-center gap-4"
            >
              <div className="h-[1px] w-16 bg-gold/40" />
              <span className="text-mushroom text-xs tracking-[0.25em] uppercase font-body">
                Limón · Costa Rica
              </span>
            </motion.div>
          </div>

          {/* Right: feature cards */}
          <div className="flex flex-col gap-5 pt-4 lg:pt-16">
            {t.about.cards.map((card, i) => {
              const Icon = iconMap[card.icon] ?? CupIcon;
              return (
                <motion.div
                  key={i}
                  custom={i + 2}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  className="group flex items-start gap-5 p-6 rounded-2xl border border-espresso/8 bg-cream hover:bg-cream-dark transition-colors duration-300 cursor-default"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-terracotta/10 text-terracotta flex items-center justify-center group-hover:bg-terracotta group-hover:text-cream transition-all duration-300">
                    <Icon />
                  </div>
                  <div>
                    <p className="font-serif text-espresso text-lg mb-1">{card.title}</p>
                    <p className="font-body text-espresso/55 text-sm leading-relaxed">{card.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
