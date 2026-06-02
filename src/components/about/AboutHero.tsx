"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

const AboutHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].about.hero;

  return (
    <section className="relative min-h-[85vh] w-full bg-[#fbfafa] flex items-center overflow-hidden pt-28 pb-20">
      
      {/* Arrière-plan : Lignes de structure minimalistes */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* --- BLOC GAUCHE : TEXTE DE PRÉSENTATION --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 text-left"
        >
          <h1 className="text-4xl md:text-6xl font-light text-[#002d5b] tracking-tight leading-[1.1] font-serif">
            {t.titlePrefix} <br />
            <span className="italic font-normal text-[#e21e26]">{t.titleHighlight}</span>.
          </h1>
          
          <p className="text-neutral-500 text-sm md:text-base font-light leading-relaxed max-w-xl">
            {t.paragraph1}
          </p>
          
          <p className="text-neutral-400 text-xs md:text-sm font-light leading-relaxed max-w-xl">
            {t.paragraph2}
          </p>
        </motion.div>

        {/* --- BLOC DROITE : VISUEL D'ART, OMBRE ET ÉVAPORATION --- */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, x: 20 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative flex justify-center items-center lg:justify-end w-full aspect-square max-w-[520px] mx-auto lg:mr-0"
        >
          {/* Halo d'ambiance asymétrique en arrière-plan (Rouge & Bleu Académie en fusion diffuse) */}
          <div className="absolute -inset-10 z-0 pointer-events-none filter blur-3xl opacity-25 mix-blend-multiply bg-radial from-[#e21e26] via-[#002d5b] to-transparent rounded-full" />

          {/* Conteneur principal avec masque d'évaporation linéaire vers le bas */}
          <div 
            className="relative w-full h-full overflow-hidden z-10 transition-transform duration-700 ease-out rounded-[60px_20px_60px_20px]"
            style={{
              maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)'
            }}
          >
            <Image 
              src={ACADEMY_MEDIA.images.outView} 
              alt={t.imageAlt || "About Academy"}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transform hover:scale-105 transition-transform duration-1000 select-none"
            />

            {/* Ombre intense et sombre (effet de surface polie sous reflet) */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 pointer-events-none z-20" />
          </div>

          {/* Cartouche Note de Tête / Badge Institutionnel Artistique */}
          <div className="absolute bottom-12 left-4 sm:-left-6 lg:-left-10 z-30 bg-neutral-950/80 backdrop-blur-md border border-neutral-800/30 py-3.5 px-5 rounded-xl shadow-xl max-w-[240px]">
            <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-400 font-bold mb-0.5">
              {lang === "fr" ? "Histoire" : "History"}
            </p>
            <p className="text-xs font-serif text-white leading-tight">
              {lang === "fr" ? "Un héritage d'excellence et d'avenir" : "A legacy of excellence and future"}
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;