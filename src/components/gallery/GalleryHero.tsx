"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const GalleryHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].galleryHero;

  return (
    <section className="pt-20 pb-10 px-6 max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-[#002d5b] mb-6">
          {t.titlePrefix} <br />
          <span className="text-[#e21e26]">{t.titleHighlight}</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          {t.description}
        </p>
        <div className="w-24 h-1.5 bg-[#e21e26] rounded-full mx-auto mt-8" />
      </motion.div>
    </section>
  );
};

export default GalleryHero;