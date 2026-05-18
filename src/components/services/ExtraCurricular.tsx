"use client";

import React from 'react';
import { Palette, Music, Trophy, Code } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const ExtraCurricular = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].extraCurricular;

  // Configuration purement technique et visuelle des icônes d'origine
  const activitiesConfig = [
    { icon: <Palette /> },
    { icon: <Music /> },
    { icon: <Trophy /> },
    { icon: <Code /> },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-[#002d5b] text-3xl font-bold text-center mb-16">
          {t.sectionTitle}
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {t.activities.map((act, i) => (
            <div key={i} className="relative p-8 bg-white border border-slate-100 rounded-[30px] shadow-sm overflow-hidden group hover:shadow-md transition-shadow">
              {/* Grille subtile sombre */}
              <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id={`grid-act-${i}`} width="25" height="25" patternUnits="userSpaceOnUse">
                      <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#002d5b" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-act-${i})`} />
                </svg>
              </div>
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="text-[#e21e26] mb-4">
                  {activitiesConfig[i].icon}
                </div>
                <span className="font-bold text-[#002d5b]">
                  {act.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExtraCurricular;