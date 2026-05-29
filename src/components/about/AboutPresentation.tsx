"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Scissors, Paintbrush, Monitor, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AboutPresentation = () => {
  const { lang } = useLanguage();
  
  // Isolation complète sous une clé unique pour éviter tout conflit
  const t = dictionaries[lang].aboutInstitution;

  // Configuration des mini-cartes de spécialités pour le visuel de droite
  const disciplines = [
    { icon: Music, label: t.stats.music, color: "text-blue-600 bg-blue-50" },
    { icon: Scissors, label: t.stats.fashion, color: "text-[#e21e26] bg-red-50" },
    { icon: Paintbrush, label: t.stats.arts, color: "text-amber-600 bg-amber-50" },
    { icon: Monitor, label: t.stats.tech, color: "text-emerald-600 bg-emerald-50" },
  ];

  return (
    <section className="py-24 bg-[#fcfbf9] text-slate-800 overflow-hidden relative">
      {/* Texture de fond subtile */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* --- BLOC TEXTE / CONTENU (À gauche - 7 colonnes) --- */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-[#e21e26]/5 px-4 py-1.5 rounded-full inline-block">
              {t.tagline}
            </span>
            
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-tight">
              {t.titlePrefix}<span className="text-[#e21e26]">{t.titleHighlight}</span>
            </h2>

            <div className="space-y-4 pt-2">
              {t.paragraphs.map((paragraph: string, index: number) => (
                <p key={index} className="text-slate-600 text-base leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </motion.div>

          {/* --- BLOC MOSAÏQUE VISUELLE / ACCENTS (À droite - 5 colonnes) --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4 relative"
          >
            {/* Décoration géométrique en arrière-plan */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-red-500/5 to-transparent rounded-[40px] -z-10 blur-xl pointer-events-none" />

            {disciplines.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  whileHover={{ 
                    y: -6, 
                    scale: 1.02,
                    boxShadow: "0 20px 40px -15px rgba(0,0,0,0.08)"
                  }}
                  className={`p-6 rounded-3xl bg-white border border-slate-100 flex flex-col justify-between min-h-[160px] transition-all duration-300 group shadow-[0_10px_30px_-10px_rgba(0,0,0,0.04)]
                    ${index === 1 ? 'transform translate-y-6' : ''}
                    ${index === 2 ? 'transform -translate-y-6' : ''}
                  `}
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      <IconComponent size={24} />
                    </div>
                    <ArrowUpRight className="text-slate-300 group-hover:text-[#e21e26] transition-colors duration-300" size={18} />
                  </div>

                  <h3 className="text-base font-bold text-slate-800 tracking-tight mt-6 group-hover:text-[#e21e26] transition-colors duration-300">
                    {item.label}
                  </h3>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutPresentation;