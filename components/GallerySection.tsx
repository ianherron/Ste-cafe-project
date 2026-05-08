'use client';

import { motion } from 'framer-motion';
import { useLanguage } from './LanguageProvider';
import { ease } from '@/lib/easing';

const mosaicGradients = [
  'linear-gradient(145deg, #2D1B0E 0%, #4A2C1A 60%, #B87333 100%)',
  'linear-gradient(160deg, #1C1008 0%, #7A4428 70%, #C4714B 100%)',
  'linear-gradient(120deg, #3D2410 0%, #2D1B0E 50%, #8B7355 100%)',
  'linear-gradient(135deg, #4A2C1A 0%, #B87333 80%, #D4A64A 100%)',
  'linear-gradient(155deg, #1C1008 0%, #C4714B 70%, #4A2C1A 100%)',
  'linear-gradient(130deg, #2D1B0E 0%, #7A8C6E 60%, #4A2C1A 100%)',
];

// mosaic layout spans: [colSpan, rowSpan]
const spans = [
  { col: 'col-span-2', row: 'row-span-2' }, // large
  { col: 'col-span-1', row: 'row-span-1' }, // small
  { col: 'col-span-1', row: 'row-span-1' }, // small
  { col: 'col-span-1', row: 'row-span-2' }, // tall
  { col: 'col-span-1', row: 'row-span-1' }, // small
  { col: 'col-span-2', row: 'row-span-1' }, // wide
];

export default function GallerySection() {
  const { t } = useLanguage();

  return (
    <section
      id="gallery"
      className="py-28 md:py-40"
      style={{ background: 'linear-gradient(180deg, #F0E8DA 0%, #FDF8F0 100%)' }}
    >
      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="mb-14 md:mb-20 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-terracotta text-xs tracking-[0.3em] uppercase font-body mb-4"
            >
              — Stecafe
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="font-serif text-espresso leading-tight"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.5rem)' }}
            >
              {t.gallery.title}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="font-body text-mushroom text-sm tracking-wide max-w-xs"
          >
            Limón Centro · Costa Rica
          </motion.p>
        </div>

        {/* Mosaic grid */}
        <div
          className="grid grid-cols-3 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3"
        >
          {t.gallery.captions.map((caption, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.75, delay: i * 0.08, ease }}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${spans[i]?.col ?? ''} ${spans[i]?.row ?? ''}`}
              style={{ background: mosaicGradients[i % mosaicGradients.length] }}
            >
              {/* Subtle inner pattern */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 30% 70%, rgba(255,255,255,0.15) 0%, transparent 50%)',
                }}
              />

              {/* Decorative element */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full border border-white/10 group-hover:scale-110 transition-transform duration-500" />

              {/* Caption */}
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                <p className="font-serif text-cream text-sm italic">{caption}</p>
              </div>

              {/* Always visible small caption */}
              <div className="absolute bottom-4 left-5">
                <p className="font-body text-white/30 text-xs tracking-wider uppercase group-hover:text-white/0 transition-colors duration-300">
                  {caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
