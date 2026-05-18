"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpenText, Users, Award } from 'lucide-react'; 
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AboutStats = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].about.statsSection;

  // Configuration structurelle couplée aux traductions dynamiques
  const stats = [
    { 
      label: t.cards.experience, 
      value: "10+", 
      icon: <GraduationCap />,
      bgColor: "bg-[#e21e26]", 
      valueColor: "text-white",
      labelColor: "text-white/80",
      gridColor: "stroke-white/20"
    },
    { 
      label: t.cards.success, 
      value: "100%", 
      icon: <Award />,
      bgColor: "bg-[#f8f6f2]", 
      valueColor: "text-[#002d5b]",
      labelColor: "text-slate-600",
      gridColor: "stroke-[#002d5b]/10"
    },
    { 
      label: t.cards.teachers, 
      value: "25+", 
      icon: <BookOpenText />,
      bgColor: "bg-[#f8f6f2]", 
      valueColor: "text-[#002d5b]",
      labelColor: "text-slate-600",
      gridColor: "stroke-[#002d5b]/10"
    },
    { 
      label: t.cards.students, 
      value: "500+", 
      icon: <Users />,
      bgColor: "bg-[#e21e26]", 
      valueColor: "text-white",
      labelColor: "text-white/80",
      gridColor: "stroke-white/20"
    },
  ];

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Grille de fond globale pour toute la section */}
      <div className="absolute inset-0 bg-[radial-gradient(#e1e1e1_1px,transparent_1px)] [background-size:32px_32px] opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center max-w-xl mx-auto">
          <h2 className="text-[#002d5b] text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {t.titlePrefix}<span className="text-[#e21e26]">{t.titleHighlight}</span>{t.titleSuffix}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7 }}
              className={`p-10 rounded-[40px] shadow-xl border border-slate-100 flex flex-col justify-between relative overflow-hidden group ${stat.bgColor}`}
            >
              {/* --- LA GRILLE INTERNE --- */}
              <div className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500">
                <svg className="w-full h-full" width="100%" height="100%">
                  <defs>
                    <pattern id={`grid-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" className={stat.gridColor} strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-${i})`} />
                </svg>
              </div>

              {/* Contenu de la carte (z-index pour rester au dessus de la grille) */}
              <div className="relative z-10">
                <div className={`text-xl mb-12 flex items-center justify-start ${stat.bgColor === 'bg-[#e21e26]' ? 'text-white' : 'text-[#002d5b]'}`}>
                  <div className={`p-4 rounded-xl backdrop-blur-sm ${stat.bgColor === 'bg-[#e21e26]' ? 'bg-white/20' : 'bg-[#e21e26]/10'}`}>
                    {stat.icon}
                  </div>
                </div>

                <span className={`text-7xl font-bold tracking-tighter block mb-3 ${stat.valueColor}`}>
                  {stat.value}
                </span>
              </div>

              <p className={`relative z-10 text-[15px] font-bold leading-relaxed max-w-[200px] ${stat.labelColor}`}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutStats;