'use client';

import { motion, type Variants } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { ease } from '@/lib/easing';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease, delay: i * 0.1 },
  }),
};

export default function HoursSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hours"
      className="relative py-28 md:py-40 overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 0% 100%, #4a2c1a33 0%, transparent 55%),
          linear-gradient(160deg, #1c1008 0%, #12090504 100%)
        `,
        backgroundColor: '#1C1008',
      }}
    >
      {/* Decorative ring */}
      <div
        className="absolute -left-24 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-gold/5 pointer-events-none"
      />
      <div
        className="absolute -left-10 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full border border-terracotta/8 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Left: Hours */}
          <div>
            <motion.p
              custom={0} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="text-gold/60 text-xs tracking-[0.3em] uppercase font-body mb-4"
            >
              — Stecafe
            </motion.p>

            <motion.h2
              custom={1} variants={fadeUp} initial="hidden" whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="font-serif text-cream leading-tight mb-12"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              {t.hours.title.split('\n').map((line, i) => (
                <span key={i} className="block">{line}</span>
              ))}
            </motion.h2>

            <div className="space-y-0">
              {t.hours.schedule.map((row, i) => (
                <motion.div
                  key={i}
                  custom={i + 2}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  className="flex items-center justify-between py-5 border-b border-cream/8 group"
                >
                  <span className="font-body text-cream/60 text-sm md:text-base tracking-wide group-hover:text-cream transition-colors duration-300">
                    {row.day}
                  </span>
                  <span className="font-serif text-gold text-sm md:text-base italic">
                    {row.time}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              className="mt-10 flex items-start gap-3"
            >
              <div className="flex-shrink-0 mt-1">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4 text-terracotta">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                  <circle cx="12" cy="9" r="2.5"/>
                </svg>
              </div>
              <div>
                <p className="font-body text-cream/50 text-sm leading-relaxed">
                  {t.hours.address}
                </p>
                <p className="font-body text-mushroom text-xs mt-1 italic">
                  {t.hours.mapNote}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right: Map placeholder */}
          <motion.div
            custom={2}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            className="relative"
          >
            <div
              className="w-full aspect-[4/3] rounded-2xl overflow-hidden relative"
              style={{
                background: `
                  radial-gradient(ellipse at 40% 35%, #4a2c1a 0%, #2d1b0e 45%, #1c1008 100%)
                `,
              }}
            >
              {/* Stylized map grid */}
              <div className="absolute inset-0 opacity-20">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`h-${i}`}
                    className="absolute left-0 right-0 border-t border-cream/20"
                    style={{ top: `${(i + 1) * 12.5}%` }}
                  />
                ))}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={`v-${i}`}
                    className="absolute top-0 bottom-0 border-l border-cream/20"
                    style={{ left: `${(i + 1) * 12.5}%` }}
                  />
                ))}
              </div>

              {/* "Roads" */}
              <div className="absolute top-[38%] left-0 right-0 h-[2px] bg-mushroom/30" />
              <div className="absolute top-[58%] left-0 right-[20%] h-[1px] bg-mushroom/20" />
              <div className="absolute top-0 bottom-0 left-[45%] w-[2px] bg-mushroom/30" />
              <div className="absolute top-[25%] bottom-0 left-[65%] w-[1px] bg-mushroom/20" />

              {/* Pin */}
              <motion.div
                className="absolute top-[34%] left-[42%]"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="relative">
                  <div className="w-5 h-5 rounded-full bg-terracotta shadow-lg shadow-terracotta/40" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cream" />
                </div>
                <div className="w-[2px] h-4 bg-terracotta mx-auto" />
                <div className="w-3 h-1 rounded-full bg-espresso/40 mx-auto" />
              </motion.div>

              {/* Label */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
                <span className="font-body text-cream/40 text-xs tracking-widest uppercase">
                  Limón Centro
                </span>
              </div>

              {/* Pulse ring */}
              <motion.div
                className="absolute top-[27%] left-[37%] w-12 h-12 rounded-full border border-terracotta/40"
                animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </div>

            {/* Address card */}
            <div className="mt-4 p-5 rounded-xl bg-bark/60 border border-cream/5">
              <p className="font-serif text-cream text-sm italic mb-1">Cafetería Stecafe</p>
              <p className="font-body text-mushroom text-xs">{t.hours.address}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
