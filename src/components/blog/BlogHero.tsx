"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Video, ArrowRight, Eye } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

const BlogHero = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].blogHero;

  // Liste de capsules vidéo "Actualités/Blog" cohérentes pour animer la section
  const blogHighlights = [
    {
      id: "main-pres",
      title: lang === "fr" ? "Présentation Officielle de l'Académie" : "Official Academy Presentation",
      category: lang === "fr" ? "Événement" : "Event",
      date: "02 Juin 2026",
      videoUrl: ACADEMY_MEDIA.videos.presentation,
      views: "1.2k"
    },
    {
      id: "activities",
      title: lang === "fr" ? "Retour sur les activités parascolaires" : "Look back at extracurricular activities",
      category: lang === "fr" ? "Activités" : "Activities",
      date: "28 Mai 2026",
      videoUrl: ACADEMY_MEDIA.videos.activity,
      views: "840"
    },
    {
      id: "journey",
      title: lang === "fr" ? "Le parcours d'apprentissage de nos élèves" : "Our students' learning journey",
      category: lang === "fr" ? "Pédagogie" : "Pedagogy",
      date: "15 Mai 2026",
      videoUrl: ACADEMY_MEDIA.videos.goal,
      views: "950"
    }
  ];

  // Gestion de la vidéo activement mise en avant
  const [activeVideo, setActiveVideo] = useState(blogHighlights[0]);

  return (
    <section className="pt-28 pb-20 bg-[#fbfafa] overflow-hidden relative">
      
      {/* Arrière-plan : Lignes de structure artistiques */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <div className="absolute top-0 left-1/3 w-[1px] h-full bg-neutral-200/60" />
        <div className="absolute top-0 left-2/3 w-[1px] h-full bg-neutral-200/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Grille principale asymétrique */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Textes de gauche (Prend 5 colonnes sur Large) */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center text-left"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e21e26]/10 text-[#e21e26] text-xs font-bold uppercase tracking-wider mb-6 w-fit backdrop-blur-sm">
              <Video className="w-3.5 h-3.5" />
              {lang === "fr" ? "Actualités en Vidéo" : "Video News"}
            </span>

            <h1 className="text-[#002d5b] text-4xl md:text-6xl font-light tracking-tight mb-6 leading-[1.1] font-serif">
              {t.titlePrefix} <br />
              <span className="italic font-normal text-[#e21e26]">{t.titleHighlight}</span>
            </h1>
            
            <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed mb-8 max-w-xl">
              {t.description || (lang === "fr" ? "Découvrez le quotidien, les événements marquants et les réussites de nos élèves à travers nos reportages immersifs." : "Discover daily life, key events, and student achievements through our immersive reports.")}
            </p>

            <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold tracking-wider uppercase">
              <Calendar className="w-4 h-4 text-[#002d5b]" />
              <span>Mis à jour régulièrement</span>
            </div>
          </motion.div>

          {/* --- BLOC DROITE REVISITÉ (Visuel d'Art & Dégradé d'Évaporation) --- */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-7 relative flex justify-center items-center lg:justify-end w-full aspect-video"
          >
            {/* Halo d'ambiance asymétrique arrière-plan (Identique au style Parfum : Rouge & Bleu Académie) */}
            <div className="absolute -inset-10 z-0 pointer-events-none filter blur-3xl opacity-25 mix-blend-multiply bg-radial from-[#e21e26] via-[#002d5b] to-transparent rounded-full" />

            {/* Conteneur principal avec masque d'évaporation linéaire vers le bas */}
            <div 
              className="relative w-full h-full overflow-hidden z-10 transition-transform duration-700 ease-out rounded-2xl"
              style={{
                maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 85%, rgba(0,0,0,0) 100%)'
              }}
            >
              <AnimatePresence mode="wait">
                <motion.video
                  key={activeVideo.id}
                  src={activeVideo.videoUrl}
                  className="w-full h-full object-cover absolute inset-0 select-none"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                />
              </AnimatePresence>

              {/* Ombre douce intégrée pour donner de la profondeur à la surface du lecteur (similaire au reflet du verre) */}
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-neutral-950/20 pointer-events-none z-20" />
            </div>

            {/* Cartouche Note / Tag de la vidéo active en overlay artistique */}
            <div className="absolute top-6 left-6 z-30 bg-neutral-950/80 backdrop-blur-md border border-neutral-800/30 py-2 px-4 rounded-xl shadow-xl">
              <p className="text-[9px] uppercase tracking-[0.22em] text-neutral-400 font-bold">
                {activeVideo.category}
              </p>
            </div>
          </motion.div>

        </div>

        {/* --- SECTION ÉLARGIE : Les "Articles" du Blog sous forme de Cartes Vidéo Tactiles --- */}
        <div className="border-t border-neutral-200/60 pt-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div className="text-left">
              <h2 className="text-xl font-light text-[#002d5b] tracking-tight uppercase">
                {lang === "fr" ? "Dernières publications" : "Recent Publications"}
              </h2>
              <p className="text-neutral-400 text-xs mt-1 font-light tracking-wide">
                {lang === "fr" ? "Cliquez sur une capsule pour charger la vidéo ci-dessus" : "Click on a capsule to load the video above"}
              </p>
            </div>
            <div className="w-12 h-[1px] bg-[#e21e26] hidden md:block" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogHighlights.map((item) => {
              const isActive = activeVideo.id === item.id;
              return (
                <motion.div
                  key={item.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setActiveVideo(item)}
                  className={`p-6 rounded-xl cursor-pointer transition-all duration-400 border text-left flex flex-col justify-between h-44 relative overflow-hidden ${
                    isActive 
                      ? "bg-white border-[#e21e26] shadow-[0_15px_30px_-10px_rgba(226,30,38,0.1)] ring-1 ring-[#e21e26]/30" 
                      : "bg-white/60 border-neutral-200/50 hover:bg-white hover:shadow-xl hover:border-neutral-300"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                        isActive ? "bg-[#e21e26]/10 text-[#e21e26]" : "bg-neutral-100 text-neutral-500"
                      }`}>
                        {item.category}
                      </span>
                      <span className="text-[11px] text-neutral-400 font-medium">{item.date}</span>
                    </div>

                    <h3 className={`text-sm font-medium leading-snug line-clamp-2 ${
                      isActive ? "text-[#e21e26]" : "text-[#002d5b]"
                    }`}>
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-neutral-100">
                    <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-light">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{item.views} {lang === "fr" ? "vues" : "views"}</span>
                    </div>
                    
                    <span className={`text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 transition-transform ${
                      isActive ? "text-[#002d5b] translate-x-1" : "text-neutral-400"
                    }`}>
                      {isActive ? (lang === "fr" ? "Lecture" : "Playing") : (lang === "fr" ? "Regarder" : "Watch")}
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>

                  {isActive && (
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#e21e26]/5 to-transparent pointer-events-none rounded-bl-full" />
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default BlogHero;