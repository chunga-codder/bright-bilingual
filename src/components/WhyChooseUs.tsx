"use client";

import React from 'react';
import { Sparkles, GraduationCap, Target, ShieldCheck, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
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
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- EN-TÊTE DU COMPOSANT (Hero intro) --- */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-[#e21e26]/10 px-4 py-1.5 rounded-full inline-block">
            {t.hero.slogan}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
            {t.title}
          </h2>
          <p className="text-xl font-medium text-slate-200 max-w-2xl mx-auto pt-2">
            {t.hero.subtitle}
          </p>
          <p className="text-base text-slate-300/80 leading-relaxed pt-2 max-w-3xl mx-auto">
            {t.hero.introduction}
          </p>
        </div>

        {/* --- GRILLE PRINCIPALE (3 colonnes sur PC, 2 sur Tablette, 1 sur Mobile) --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* --- BLOC APPEL À L'INSCRIPTION (CTA intégré au milieu de la grille) --- */}
          <div className="group bg-gradient-to-br from-[#e21e26] to-[#b3141b] border border-white/20 p-8 rounded-3xl shadow-2xl flex flex-col justify-between relative overflow-hidden transform transition-all duration-500 hover:-translate-y-1">
            {/* Lueur diffuse interne pour l'élégance */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none" />
            
            <div>
              <span className="text-xs font-bold uppercase tracking-widest bg-white/20 text-white px-3 py-1 rounded-full inline-block mb-6">
                Admission 2026-2027
              </span>
              <h3 className="text-2xl font-extrabold tracking-wide text-white mb-4 leading-tight">
                {t.cta.tagline}
              </h3>
              <p className="text-white/95 text-sm leading-relaxed mb-6">
                {t.cta.closing}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 mt-auto">
              <button className="w-full bg-white text-[#e21e26] hover:bg-slate-100 font-bold px-6 py-4 rounded-xl shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 group/btn active:translate-y-0 text-xs uppercase tracking-wider">
                <span>{t.cta.enrollment}</span>
                <ArrowRight className="transition-transform duration-300 group-hover/btn:translate-x-1" size={16} />
              </button>
            </div>
          </div>

          {/* --- BLOCS DYNAMIQUES DES PILIERS --- */}
          {pillarsConfig.map((pillar) => {
            const IconComponent = pillar.icon;
            const data = t.pillars[pillar.id];

            // Détection si la carte possède des sous-puces
            const hasPoints = 'points' in data && Array.isArray(data.points);

            return (
              <div
                key={pillar.id}
                className="group bg-[#0c2b4e] border border-white/10 p-8 rounded-3xl transition-all duration-500 
                  hover:bg-gradient-to-br hover:from-[#113864] hover:to-[#0c2b4e]/30 hover:border-white/20 hover:-translate-y-1 shadow-2xl flex flex-col justify-between"
              >
                <div>
                  {/* Icône hautement visible et raffinée */}
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/5 flex items-center justify-center mb-6 
                    group-hover:bg-[#e21e26]/15 group-hover:border-[#e21e26]/20 transition-all duration-500">
                    <IconComponent 
                      className="text-[#e21e26] transition-transform duration-500 group-hover:scale-110" 
                      size={28} 
                    />
                  </div>

                  {/* Titre et Description */}
                  <h3 className="text-2xl font-bold tracking-wide text-white group-hover:text-red-400 transition-colors duration-300 mb-3">
                    {data.title}
                  </h3>
                  <p className="text-slate-300/90 text-sm leading-relaxed mb-6">
                    {data.desc}
                  </p>
                </div>

                {/* Rendu dynamique des points alignés au bas */}
                {hasPoints && (
                  <ul className="space-y-3 pt-4 border-t border-white/10 mt-auto">
                    {(data.points as string[]).map((point, index) => (
                      <li key={index} className="flex items-start space-x-3 text-sm text-slate-200">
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

        {/* --- BLOC VIDÉO PANORAMIQUE (Prend toute la largeur en bas) --- */}
        <div className="mt-16 w-full h-[250px] sm:h-[380px] md:h-[480px] lg:h-[560px] bg-slate-950/60 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative group flex items-center justify-center">
          <video 
            src={ACADEMY_MEDIA.videos.welcome3}
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0"
            controls
            autoPlay
            muted
            loop
            playsInline
          />
          {/* Dégradé esthétique de superposition de couleur */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#001f3f]/40 via-transparent to-transparent pointer-events-none mix-blend-multiply" />
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;