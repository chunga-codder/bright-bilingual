"use client";

import React from 'react';
import { Sparkles, GraduationCap, Target, ShieldCheck, Heart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

const WhyChooseUs = () => {
  const { lang } = useLanguage();
  
  // Isolation complète sous la clé unique pour éviter tout conflit
  const t = dictionaries[lang].whyChooseBBright;

  // Typage strict pour l'indexation TypeScript sécurisée
  type PillarKey = keyof typeof t.pillars;

  // Configuration des piliers avec leurs icônes respectives
  const pillarsConfig: { id: PillarKey; icon: React.ComponentType<any> }[] = [
    { id: 'techniques', icon: Sparkles },
    { id: 'teachers', icon: GraduationCap },
    { id: 'results', icon: Target },
    { id: 'environment', icon: ShieldCheck },
    { id: 'holistic', icon: Heart },
  ];

  return (
    <section className="py-24 bg-[#001f3f] text-white overflow-hidden relative">
      
      {/* Effets de lumière en arrière-plan (Gradients diffus) */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#e21e26]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- EN-TÊTE DU COMPOSANT (Hero intro) --- */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-[#e21e26]/10 px-4 py-1.5 rounded-full inline-block">
            {t.hero.slogan}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            {t.title}
          </h2>
          <p className="text-xl font-medium text-blue-300/90 max-w-2xl mx-auto pt-2">
            {t.hero.subtitle}
          </p>
          <p className="text-base text-blue-100/70 leading-relaxed pt-2 max-w-3xl mx-auto">
            {t.hero.introduction}
          </p>
        </div>

        {/* --- GRILLE DES PILIERS + VIDÉO (Section principale) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
          
          {/* --- BLOC VIDÉO INTÉGRÉ --- */}
          <div className="md:col-span-2 lg:col-span-1 bg-black/40 border border-white/5 rounded-3xl overflow-hidden shadow-2xl relative group aspect-video lg:aspect-auto lg:h-[420px] flex items-center justify-center">
            <video 
              src={ACADEMY_MEDIA.videos.presentation} // Changez ce chemin par votre fichier vidéo
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              controls
              autoPlay
              muted
              loop
              playsInline
            />
            {/* Overlay discret pour l'esthétique quand la vidéo n'est pas survolée */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/40 via-transparent to-transparent pointer-events-none mix-blend-multiply" />
          </div>

          {/* --- BLOCS DYNAMIQUES DES PILIERS --- */}
          {pillarsConfig.map((pillar) => {
            const IconComponent = pillar.icon;
            const data = t.pillars[pillar.id];

            // Détection si la carte possède des sous-puces (comme techniques ou results)
            const hasPoints = 'points' in data && Array.isArray(data.points);

            return (
              <div
                key={pillar.id}
                className={`group bg-white/[0.03] border border-white/5 p-8 rounded-3xl transition-all duration-500 
                  hover:bg-white/[0.06] hover:border-white/10 shadow-xl
                  ${hasPoints ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''}`}
              >
                {/* Icône à visibilité maximale, animation fluide au survol */}
                <div className="w-14 h-14 rounded-2xl bg-white/[0.04] flex items-center justify-center mb-6 
                  group-hover:bg-[#e21e26]/10 transition-colors duration-500">
                  <IconComponent 
                    className="text-[#e21e26] transition-transform duration-500 group-hover:scale-110" 
                    size={28} 
                  />
                </div>

                {/* Titre et Description */}
                <h3 className="text-2xl font-bold tracking-wide group-hover:text-red-400 transition-colors duration-300 mb-3">
                  {data.title}
                </h3>
                <p className="text-blue-100/70 text-sm leading-relaxed mb-6">
                  {data.desc}
                </p>

                {/* Rendu dynamique des points si existants */}
                {hasPoints && (
                  <ul className="space-y-3 pt-2 border-t border-white/5">
                    {(data.points as string[]).map((point, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm text-blue-100/80">
                        <CheckCircle2 className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>

        {/* --- APPEL À L'ACTION DE FIN (CTA) --- */}
        <div className="mt-24 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/5 p-8 md:p-12 rounded-3xl text-center max-w-4xl mx-auto space-y-6 relative overflow-hidden">
          {/* Lueur d'accentuation interne */}
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#e21e26]/10 rounded-full blur-2xl pointer-events-none" />
          
          <h4 className="text-xl md:text-2xl font-bold text-red-400 max-w-2xl mx-auto leading-snug">
            {t.cta.tagline}
          </h4>
          
          <p className="text-base text-blue-100/70 max-w-2xl mx-auto">
            {t.cta.closing}
          </p>

          <div className="pt-4">
            <button className="bg-[#e21e26] text-white hover:bg-red-700 font-bold px-10 py-4 rounded-xl shadow-lg shadow-red-600/10 hover:shadow-red-600/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 tracking-wide text-sm uppercase">
              {t.cta.enrollment}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;