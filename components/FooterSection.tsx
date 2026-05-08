'use client';

import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';

export default function FooterSection() {
  const { t } = useLanguage();

  return (
    <footer
      className="relative overflow-hidden py-20 md:py-28"
      style={{
        background: `
          radial-gradient(ellipse at 50% 0%, #2d1b0e 0%, transparent 60%),
          linear-gradient(180deg, #0e0906 0%, #1C1008 100%)
        `,
      }}
    >
      {/* Large decorative text */}
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-serif text-cream/[0.022] select-none pointer-events-none leading-none"
        style={{ fontSize: 'clamp(6rem, 20vw, 22rem)' }}
        aria-hidden="true"
      >
        Stecafe
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 items-center">

          {/* Left: Logo / brand */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-serif text-cream/50 text-xs tracking-[0.3em] uppercase mb-3">
              Cafetería
            </p>
            <h2 className="font-serif text-cream text-4xl leading-none mb-4">
              Stecafe
            </h2>
            <div className="h-[1px] w-12 bg-gold/40" />
          </motion.div>

          {/* Center: Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center"
          >
            <p className="font-serif text-cream/50 italic text-lg md:text-xl leading-relaxed">
              &ldquo;{t.footer.tagline}&rdquo;
            </p>
          </motion.div>

          {/* Right: Social */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-right"
          >
            <a
              href="https://instagram.com/cafeteria_stecafe"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 group"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-mushroom group-hover:text-cream transition-colors duration-300"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
              <span className="font-body text-mushroom text-sm tracking-wide group-hover:text-cream link-underline transition-colors duration-300">
                {t.footer.instagram}
              </span>
            </a>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="h-[1px] bg-cream/8 mt-16 mb-8 origin-left"
        />

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-cream/25 text-xs tracking-wide">
            {t.footer.copyright}
          </p>
          <p className="font-body text-cream/15 text-xs">
            Limón Centro · Costa Rica
          </p>
        </div>
      </div>
    </footer>
  );
}
