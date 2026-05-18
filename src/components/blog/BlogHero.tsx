"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const BlogHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].blogHero;

  return (
    <section className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <h1 className="text-[#002d5b] text-5xl md:text-7xl font-bold tracking-tight mb-6">
          {t.titlePrefix} <br />
          <span className="text-[#e21e26]">{t.titleHighlight}</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium leading-relaxed">
          {t.description}
        </p>
        <div className="w-20 h-2 bg-[#e21e26] rounded-full mt-8" />
      </motion.div>
    </section>
  );
};

export default BlogHero;