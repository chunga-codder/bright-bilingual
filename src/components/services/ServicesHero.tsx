"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const ServicesHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].servicesHero;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-[#002d5b] tracking-tight">
            {t.titlePrefix} <span className="text-[#e21e26]">{t.titleHighlight}</span>{t.titleSuffix}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.description}
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[450px]"
        >
          <div className="relative h-full w-full bg-slate-100 rounded-[80px_20px_80px_20px] overflow-hidden shadow-2xl z-10">
            <Image 
              src="/be-bright/mediatech.jpeg" 
              alt={t.imageAlt}
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-[#002d5b] rounded-[80px_20px_80px_20px] z-0" />
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesHero;