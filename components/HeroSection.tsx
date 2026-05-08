'use client';

import { motion, type Variants } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { ease } from '@/lib/easing';

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.3 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.1 } },
};

export default function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="grain relative min-h-screen"
      style={{
        background: `
          radial-gradient(ellipse at 50% 35%, #3d2010 0%, transparent 60%),
          radial-gradient(ellipse at 15% 80%, rgba(184,115,51,0.10) 0%, transparent 50%),
          linear-gradient(160deg, #1c1008 0%, #0e0906 60%, #1a0d07 100%)
        `,
      }}
    >
      {/* ── Background rings — centred behind the title ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 'min(80vw, 480px)', aspectRatio: '1',
            top: '18%', left: '50%', transform: 'translateX(-50%)',
            border: '1px solid rgba(184,115,51,0.38)',
          }}
          initial={{ opacity: 0, scale: 0.78 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.2 }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 'min(60vw, 360px)', aspectRatio: '1',
            top: '18%', left: '50%', transform: 'translateX(-50%)',
            border: '1px solid rgba(196,113,75,0.28)',
          }}
          initial={{ opacity: 0, scale: 0.82 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.36 }}
        />
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 'min(40vw, 240px)', aspectRatio: '1',
            top: '18%', left: '50%', transform: 'translateX(-50%)',
            border: '1px solid rgba(253,248,240,0.14)',
          }}
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut', delay: 0.52 }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-64"
          style={{ background: 'linear-gradient(to top, rgba(184,115,51,0.08), transparent)' }}
        />
      </div>

      {/* ── Content: top pinned + bottom pinned ── */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col min-h-screen px-7 md:px-16 lg:px-24"
      >
        {/* TOP block */}
        <div style={{ paddingTop: 'max(6rem, 16vh)' }}>
          <motion.p
            variants={fadeIn}
            className="font-body uppercase tracking-[0.3em] text-gold/60 mb-5"
            style={{ fontSize: '0.65rem' }}
          >
            Cafetería · Limón, Costa Rica
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="font-serif text-cream leading-none mb-5"
            style={{ fontSize: 'clamp(3.8rem, 16vw, 10.5rem)', letterSpacing: '-0.025em' }}
          >
            Ste
            <span style={{ WebkitTextStroke: '2px #FDF8F0', color: 'transparent' }}>
              cafe
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="font-serif text-cream/50 italic leading-snug"
            style={{ fontSize: 'clamp(0.95rem, 2.2vw, 1.55rem)', maxWidth: '420px' }}
          >
            {t.hero.tagline.split('\n').map((line, i) => (
              <span key={i} className="block">{line}</span>
            ))}
          </motion.p>
        </div>

        {/* Middle space — stamp/seal */}
        <div className="flex-1 flex items-center justify-start py-8">
          <motion.div
            variants={fadeIn}
            className="relative w-36 h-36 md:w-44 md:h-44"
          >
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{ border: '1px solid rgba(184,115,51,0.35)' }}
            />
            {/* Inner ring */}
            <div
              className="absolute rounded-full"
              style={{ inset: '10px', border: '1px solid rgba(184,115,51,0.2)' }}
            />

            {/* Rotating circular text */}
            <svg
              viewBox="0 0 144 144"
              className="absolute inset-0 w-full h-full animate-[spin_30s_linear_infinite]"
              aria-hidden="true"
            >
              <defs>
                <path id="circlePath" d="M 72,72 m -52,0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0" />
              </defs>
              <text
                className="font-body"
                style={{
                  fontSize: '11px',
                  fill: 'rgba(184,115,51,0.55)',
                  letterSpacing: '3px',
                  textTransform: 'uppercase',
                  fontFamily: 'inherit',
                }}
              >
                <textPath href="#circlePath">
                  STECAFE · LIMÓN · COSTA RICA · EST. 2025 ·{' '}
                </textPath>
              </text>
            </svg>

            {/* Center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
              <span
                className="font-serif text-cream/30 leading-none"
                style={{ fontSize: '2rem', letterSpacing: '-0.03em' }}
              >
                SC
              </span>
              <div className="w-5 h-[1px] bg-gold/25" />
              <span
                className="font-body text-gold/35 uppercase tracking-[0.2em]"
                style={{ fontSize: '0.5rem' }}
              >
                2025
              </span>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM block */}
        <div className="pb-14 md:pb-20">
          <motion.div variants={fadeIn} className="flex items-center gap-4 mb-6">
            <div className="w-8 h-[1px] bg-gold/30" />
            <p className="font-body text-mushroom uppercase tracking-[0.18em]" style={{ fontSize: '0.62rem' }}>
              {t.hero.subtitle}
            </p>
          </motion.div>

          <motion.div variants={fadeUp}>
            <a href="#menu" className="inline-flex items-center gap-4 group">
              <span className="px-7 py-3.5 rounded-full border border-cream/20 text-cream font-body text-xs tracking-widest uppercase bg-cream/5 transition-all duration-500 group-hover:bg-cream group-hover:text-espresso group-hover:border-cream">
                {t.hero.cta}
              </span>
              <span className="w-8 h-[1px] bg-cream/30 transition-all duration-500 group-hover:w-14 group-hover:bg-cream" />
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <motion.div
          className="w-[1px] h-8 mx-auto bg-gradient-to-b from-cream/30 to-transparent"
          animate={{ scaleY: [0, 1, 0] }}
          style={{ originY: 0 }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1 }}
        />
      </motion.div>
    </section>
  );
}
