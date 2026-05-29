"use client";

import React from 'react';
import { 
  Bus, 
  Utensils, 
  Clock, 
  Laptop, 
  Users, 
  GraduationCap, 
  Award, 
  ShieldCheck 
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const ServiceFeatures = () => {
  const { lang } = useLanguage();
  
  const hero = dictionaries[lang].hero;
  const t = dictionaries[lang].serviceFeatures;
  const cta = dictionaries[lang].cta;

  // 1. On définit un type strict basé uniquement sur les clés réelles de serviceFeatures
  type FeatureKey = keyof typeof t;

  // 2. On type explicitement le tableau pour que 'id' soit reconnu comme une clé valide de 't'
  const features: { id: FeatureKey; icon: React.ComponentType<any> }[] = [
    { id: 'canteen', icon: Utensils },
    { id: 'transport', icon: Bus },
    { id: 'daycare', icon: Clock },
    { id: 'pedagogy', icon: Laptop },
    { id: 'classSize', icon: Users },
    { id: 'staff', icon: ShieldCheck },
    { id: 'activities', icon: Award },
    { id: 'formation', icon: GraduationCap },
  ];

  return (
    <section className="py-20 bg-[#002d5b] text-white overflow-hidden relative">
      {/* Grille massive en arrière-plan */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid-features" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid-features)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- Section d'introduction (Début) --- */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-red-500/10 px-4 py-1.5 rounded-full">
            {hero.slogan}
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-white pt-2">
            {hero.introduction}
          </h2>
        </div>

        {/* --- Grille des fonctionnalités (8 éléments) --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 text-center">
          {features.map((item) => {
            const IconComponent = item.icon;
            
            // TypeScript sait maintenant que item.id est une clé valide, plus d'erreur implicite !
            const featureData = t[item.id];
            if (!featureData) return null;

            return (
              <div 
                key={item.id} 
                className="group space-y-4 p-6 rounded-2xl transition-all duration-300 hover:bg-white/5"
              >
                <IconComponent 
                  className="mx-auto text-[#e21e26] transition-transform duration-500 group-hover:scale-110" 
                  size={42} 
                />
                <h3 className="text-xl font-bold tracking-wide group-hover:text-red-400 transition-colors duration-300">
                  {featureData.title}
                </h3>
                <p className="text-blue-100/70 text-sm leading-relaxed max-w-sm mx-auto">
                  {featureData.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* --- Section de conclusion / Appel à l'action (Fin) --- */}
        <div className="mt-20 border-t border-white/10 pt-12 text-center max-w-2xl mx-auto space-y-6">
          <p className="text-lg italic text-blue-100/80">
            "{cta.closing}"
          </p>
          <div className="pt-2">
            <button className="bg-[#e21e26] text-white hover:bg-red-700 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-red-600/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0">
              {cta.enrollment}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServiceFeatures;