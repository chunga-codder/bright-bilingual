"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart } from 'lucide-react'; 
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AboutMission = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].about.missionSection;

  // Configuration structurelle des cartes mappée avec les traductions dynamiques
  const missionCards = [
    {
      title: t.cards.mission.title,
      desc: t.cards.mission.desc,
      icon: <Target />,
      bgColor: "bg-[#002d5b]", // Bleu Nuit
      textColor: "text-white",
      descColor: "text-blue-100/80",
      gridColor: "stroke-white/10",
      radius: "rounded-[60px_20px_60px_20px]"
    },
    {
      title: t.cards.vision.title,
      desc: t.cards.vision.desc,
      icon: <Eye />,
      bgColor: "bg-[#e21e26]", // Rouge Be Bright
      textColor: "text-white",
      descColor: "text-red-100/80",
      gridColor: "stroke-white/15",
      radius: "rounded-[20px_60px_20px_60px]"
    },
    {
      title: t.cards.values.title,
      desc: t.cards.values.desc,
      icon: <Heart />,
      bgColor: "bg-[#f8f6f2]", // Blanc Cassé
      textColor: "text-[#002d5b]",
      descColor: "text-slate-600",
      gridColor: "stroke-[#002d5b]/10",
      radius: "rounded-[60px_20px_60px_20px]"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* EN-TÊTE DE LA SECTION (Titre en haut, Description juste en dessous) */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6 max-w-4xl"
          >
            <div>
              <h2 className="text-[#002d5b] text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
                {t.titlePrefix} <br /> 
                <span className="text-[#e21e26]">{t.titleHighlight}</span>
              </h2>
              <div className="w-24 h-1.5 bg-[#e21e26] rounded-full" />
            </div>
            
            {/* Le texte descriptif vient se placer en dessous sur sa propre ligne */}
            <p className="text-slate-500 font-medium text-base md:text-lg max-w-2xl leading-relaxed pt-2">
              {t.subtitle}
            </p>
          </motion.div>
        </div>

        {/* GRILLE BENTO DES MISSIONS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {missionCards.map((card, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative p-10 h-[380px] ${card.radius} ${card.bgColor} shadow-xl flex flex-col overflow-hidden group border border-slate-100`}
            >
              {/* LA GRILLE VISIBLE */}
              <div className="absolute inset-0 pointer-events-none opacity-30 group-hover:opacity-50 transition-opacity duration-500">
                <svg className="w-full h-full" width="100%" height="100%">
                  <defs>
                    <pattern id={`mission-grid-${index}`} width="35" height="35" patternUnits="userSpaceOnUse">
                      <path d="M 35 0 L 0 0 0 35" fill="none" className={card.gridColor} strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#mission-grid-${index})`} />
                </svg>
              </div>

              {/* Contenu supérieur */}
              <div className="relative z-10 shrink-0">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 text-2xl backdrop-blur-md ${card.bgColor === 'bg-[#f8f6f2]' ? 'bg-[#002d5b]/5 text-[#002d5b]' : 'bg-white/20 text-white'}`}>
                  {card.icon}
                </div>
                <h3 className={`text-3xl font-bold mb-4 tracking-tight ${card.textColor}`}>
                  {card.title}
                </h3>
              </div>

              {/* Contenu inférieur scrollable de manière transparente */}
              <div className="relative z-10 flex-1 overflow-y-auto pr-1 scrollbar-hide">
                <p className={`text-base leading-relaxed font-bold ${card.descColor}`}>
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Injection globale des styles utilitaires pour masquer la barre de défilement */}
      <style jsx global>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default AboutMission;