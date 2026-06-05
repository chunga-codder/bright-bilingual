"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Music, Scissors, Paintbrush, Monitor, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AboutPresentation = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].aboutInstitution;

  const disciplines = [
    { icon: Music, label: t.stats.music, color: "text-blue-600 bg-blue-50" },
    { icon: Scissors, label: t.stats.fashion, color: "text-[#e21e26] bg-red-50" },
    { icon: Paintbrush, label: t.stats.arts, color: "text-amber-600 bg-amber-50" },
    { icon: Monitor, label: t.stats.tech, color: "text-emerald-600 bg-emerald-50" },
  ];

  return (
    <section className="py-24 pb-32 bg-[#fcfbf9] text-slate-800 overflow-hidden relative">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Texte */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center space-y-6 mb-24"
        >
          <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-[#e21e26]/5 px-4 py-1.5 rounded-full inline-block">
            {t.tagline}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {t.titlePrefix}<span className="text-[#e21e26]">{t.titleHighlight}</span>
          </h2>
          <div className="space-y-6 pt-4 text-left md:text-center max-w-3xl mx-auto">
            {t.paragraphs.map((paragraph: string, index: number) => (
              <p key={index} className="text-slate-600 text-base md:text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Section Grille */}
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight leading-snug">
              {t.vocationsTitle}
            </h3>
          </motion.div>

          {/* Grille alignée (sans décalage) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative pt-6"
          >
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
                  className="p-6 rounded-3xl bg-white border border-slate-100 flex flex-col justify-between min-h-[180px] transition-all duration-300 group shadow-[0_10px_30px_-10px_rgba(0,0,0,0.04)]"
                >
                  <div className="flex justify-between items-start w-full">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      <IconComponent size={24} />
                    </div>
                    <ArrowUpRight className="text-slate-300 group-hover:text-[#e21e26] transition-colors duration-300" size={18} />
                  </div>
                  <h4 className="text-base font-bold text-slate-800 tracking-tight mt-8 group-hover:text-[#e21e26] transition-colors duration-300">
                    {item.label}
                  </h4>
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