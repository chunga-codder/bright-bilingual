"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

/**
 * BentoBlogGrid - Version Académique Unifiée
 * Contenu optimisé pour Be Bright Bilingual Academy.
 */
const BentoBlogGrid = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].bentoBlog;

  return (
    <section className="max-w-7xl mx-auto px-6 p-4 md:p-8 bg-white">
      
      {/* --- HEADER INTÉGRÉ --- */}
      <div className="flex justify-between items-center mb-10 px-2">
        <h1 className="text-5xl md:text-6xl tracking-tighter text-black uppercase">
          {t.journal}
        </h1>
        <button className="hidden md:flex items-center gap-2 px-8 py-3 bg-slate-100 rounded-full font-bold text-sm hover:bg-slate-200 transition-all">
          {t.viewAll} <ArrowRight size={18} />
        </button>
      </div>

      {/* --- GRILLE BENTO --- */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(250px,auto)]">
        
        {/* 1. ARTICLE PRINCIPAL - LE BILINGUISME */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-5 md:row-span-2 group cursor-pointer"
        >
          <div className="relative h-full bg-slate-50 rounded-[50px] overflow-hidden flex flex-col border border-slate-100 shadow-sm">
            <div className="relative flex-grow min-h-[300px]">
              <Image 
                src={ACADEMY_MEDIA.images.mediaTech} 
                alt={t.articleBilingual.title} 
                fill 
                priority
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
              <div className="absolute top-6 left-6 w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-2xl shadow-inner">
                🌍
              </div>
            </div>
            <div className="p-10 bg-white">
              <p className="text-sm font-bold text-slate-400 mb-4 uppercase tracking-widest">
                {t.articleBilingual.tag} <span className="text-black">.</span> {t.articleBilingual.date}
              </p>
              <h2 className="text-3xl md:text-4xl leading-[0.95] uppercase tracking-tighter text-black">
                {t.articleBilingual.title}
              </h2>
            </div>
          </div>
        </motion.div>

        {/* 2. ARTICLE TEXTE - ÉVEIL ET CRÉATIVITÉ */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-4 bg-[#d9f99d] rounded-[50px] p-10 relative overflow-hidden group cursor-pointer shadow-sm"
        >
          {/* Grille technique intégrée (Points) */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%">
              <defs>
                <pattern id="grid-dots-blog" width="30" height="30" patternUnits="userSpaceOnUse">
                  <circle cx="15" cy="15" r="1.2" fill="black" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-dots-blog)" />
            </svg>
          </div>
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex justify-between items-start mb-8">
              <span className="text-sm font-bold text-black uppercase tracking-wider">{t.articleArt.tag}</span>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:rotate-45 transition-transform duration-500">
                <ArrowUpRight size={24} />
              </div>
            </div>
            
            <h2 className="text-2xl md:text-3xl text-black uppercase leading-tight mb-4 tracking-tighter">
              {t.articleArt.title}
            </h2>
            <p className="text-sm font-bold text-black/60 mb-8 leading-relaxed">
              {t.articleArt.desc} <span className="underline decoration-2 underline-offset-4">{t.readMore}</span>
            </p>
            
            <div className="mt-auto space-y-2">
              {t.quickLinks.map((link, idx) => (
                <div key={idx} className="flex text-black justify-between items-center py-4 border-t border-black/10 group/item">
                  <span className="font-extrabold text-black text-[13px] uppercase tracking-tighter">{link}</span>
                  <ArrowRight size={16} className="group-hover/item:translate-x-2 transition-transform" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* 3. ARTICLE VERTICAL - SUCCÈS SCOLAIRE */}
        <motion.div 
          whileHover={{ scale: 0.98 }}
          className="md:col-span-3 md:row-span-2 bg-[#bae6fd] rounded-[50px] overflow-hidden relative group cursor-pointer shadow-sm"
        >
          <Image 
            src={ACADEMY_MEDIA.images.classWithStudent} 
            alt={t.articleSuccess.title} 
            fill 
            className="object-cover opacity-90 group-hover:scale-110 transition-transform duration-1000" 
          />
          <div className="absolute inset-0 p-10 flex flex-col justify-start text-black z-10 bg-gradient-to-b from-white/20 via-transparent to-transparent">
            <span className="text-sm font-bold mb-1 uppercase tracking-wider">{t.articleSuccess.tag}</span>
            <span className="text-[10px] text-black mb-6 px-3 py-1 bg-white/60 backdrop-blur-sm rounded-full w-fit font-bold">{t.articleSuccess.badge}</span>
            <h2 className="text-3xl text-black uppercase leading-[0.9] tracking-tighter max-w-[150px]">
              {t.articleSuccess.title}
            </h2>
            
            <div className="mt-auto self-end">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:bg-black group-hover:text-white transition-all duration-300 border border-white/50">
                <ArrowRight size={28} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* 4. VIDÉO EN LIVE - UNE JOURNÉE TYPE */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-4 bg-slate-900 rounded-[50px] overflow-hidden relative group cursor-pointer shadow-sm aspect-video md:aspect-auto"
        >
          {/* Remplacement par l'élément vidéo HTML5 natif branché sur Cloudinary pour un rendu dynamique */}
          <video 
            src={ACADEMY_MEDIA.videos.welcome3} 
            className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500 absolute inset-0"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-black/10 flex flex-col justify-end p-10 text-white group-hover:bg-black/30 transition-all z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 group-hover:scale-110 transition-all duration-500 shadow-xl">
              <Play fill="white" size={28} className="ml-1 text-white" />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase mb-2 text-white/90">{t.articleVideo.tag}</span>
            <h3 className="text-xl text-white uppercase tracking-tighter leading-tight font-bold">
              {t.articleVideo.title}
            </h3>
          </div>
        </motion.div>

        {/* 5. CATÉGORIES ET FILTRES */}
        <motion.div 
          whileHover={{ y: -5 }}
          className="md:col-span-5 bg-[#c7d2fe] rounded-[50px] p-10 flex flex-col relative group shadow-sm"
        >
          <div className="flex flex-wrap gap-3 mb-10 relative z-10">
            {t.categories.map((cat, i) => (
              <button 
                key={i} 
                className="px-5 py-2.5 bg-white/50 backdrop-blur-sm rounded-full text-[11px] text-black uppercase font-bold tracking-tight hover:bg-white hover:scale-105 transition-all duration-200"
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="mt-auto flex justify-between items-center relative z-10">
            <span className="text-2xl text-black uppercase tracking-tighter">{t.exploreTopics}</span>
            <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center group-hover:translate-x-3 transition-transform duration-500 shadow-md">
              <ArrowRight size={28} />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default BentoBlogGrid;