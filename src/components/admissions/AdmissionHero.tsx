"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AdmissionHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].admissionHero;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* TEXT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-[#002d5b] tracking-tight">
            {t.titlePrefix} <span className="text-[#e21e26]">{t.titleHighlight}</span> {t.titleSuffix}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.description}
          </p>
        </motion.div>

        {/* IMAGE HERO */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative h-[400px] w-full"
        >
          <div className="relative h-full w-full bg-slate-100 rounded-[20px_80px_20px_80px] overflow-hidden shadow-2xl z-10">
            <Image 
              src="/be-bright/student.jpeg" 
              alt={t.imageAlt}
              fill
              className="object-cover"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-full h-full border-2 border-[#e21e26] rounded-[20px_80px_20px_80px] z-0" />
        </motion.div>
        
      </div>
    </section>
  );
};

export default AdmissionHero;