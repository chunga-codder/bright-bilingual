"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Baby, School } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AcademicLevels = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].academicLevels;

  // Configuration purement visuelle et technique conservée
  const cyclesConfig = [
    { 
      icon: <Baby />,
      color: "bg-[#002d5b]", 
      grid: "stroke-white/10"
    },
    { 
      icon: <School />,
      color: "bg-[#e21e26]", 
      grid: "stroke-white/20"
    }
  ];

  return (
    <section className="py-24 bg-[#f8f6f2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-[#002d5b] text-3xl md:text-4xl font-bold mb-4">
            {t.sectionTitle}
          </h2>
          <div className="w-20 h-1.5 bg-[#e21e26] rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.cycles.map((cycle, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className={`relative p-12 h-[350px] rounded-[40px] overflow-hidden group ${cyclesConfig[i].color} text-white shadow-2xl`}
            >
              {/* Grille visible */}
              <div className="absolute inset-0 opacity-30">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id={`grid-cycle-${i}`} width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" className={cyclesConfig[i].grid} strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-cycle-${i})`} />
                </svg>
              </div>
              
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="p-4 bg-white/20 w-fit rounded-2xl backdrop-blur-md">
                  {cyclesConfig[i].icon}
                </div>
                <div>
                  <h3 className="text-3xl font-bold mb-4">
                    {cycle.title}
                  </h3>
                  <p className="text-white/80 text-lg leading-relaxed">
                    {cycle.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicLevels;