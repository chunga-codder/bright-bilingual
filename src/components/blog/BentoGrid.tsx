"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

/**
 * BentoBlogGrid - Design carré uniforme
 * Organisation : Vidéos -> Images -> Textes
 */
const BentoBlogGrid = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].bentoBlog;

  return (
    <section className="max-w-7xl mx-auto px-6 p-4 md:p-8 bg-white">
      
      {/* --- HEADER --- */}
      <div className="flex justify-between items-center mb-10 px-2">
        <h1 className="text-5xl md:text-6xl tracking-tighter text-black uppercase">
          {t.journal}
        </h1>
        <button className="hidden md:flex items-center gap-2 px-8 py-3 bg-slate-100 rounded-full font-bold text-sm hover:bg-slate-200 transition-all">
          {t.viewAll} <ArrowRight size={18} />
        </button>
      </div>

      {/* --- GRILLE ORGANISÉE --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* --- ZONE VIDÉOS --- */}
        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-slate-900 rounded-[40px] overflow-hidden relative shadow-sm">
          <video src={ACADEMY_MEDIA.videos.activity} className="w-full h-full object-cover opacity-60" autoPlay muted loop playsInline />
          <div className="absolute inset-0 p-8 flex flex-col justify-end">
             <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest mb-2">{(t as any).articleMasonry.tag}</p>
             <h2 className="text-xl uppercase tracking-tighter text-white">{(t as any).articleMasonry.title}</h2>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-slate-900 rounded-[40px] overflow-hidden relative shadow-sm">
          <video src={ACADEMY_MEDIA.videos.welcome3} className="w-full h-full object-cover opacity-60" autoPlay muted loop playsInline />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
              <Play fill="white" size={24} className="text-white ml-1" />
            </div>
          </div>
        </motion.div>

        {/* --- ZONE IMAGES --- */}
        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-slate-50 rounded-[40px] overflow-hidden border border-slate-100 shadow-sm flex flex-col">
          <div className="relative h-2/3">
            <Image src={ACADEMY_MEDIA.images.mediaTech} alt={t.articleBilingual.title} fill className="object-cover" />
          </div>
          <div className="p-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{t.articleBilingual.tag}</p>
            <h2 className="text-xl uppercase tracking-tighter text-black">{t.articleBilingual.title}</h2>
          </div>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-[#bae6fd] rounded-[40px] overflow-hidden relative shadow-sm">
          <Image src={ACADEMY_MEDIA.images.classWithStudent} alt={t.articleSuccess.title} fill className="object-cover" />
          <div className="absolute inset-0 p-8 flex flex-col justify-end bg-black/10">
            <h2 className="text-2xl uppercase tracking-tighter text-black">{t.articleSuccess.title}</h2>
          </div>
        </motion.div>

        {/* --- ZONE TEXTE / ÉDITORIAL --- */}
        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-[#d9f99d] rounded-[40px] p-8 flex flex-col justify-between shadow-sm">
          <h2 className="text-2xl uppercase tracking-tighter text-black">{t.articleArt.title}</h2>
          <p className="text-xs font-bold text-black/60">{t.articleArt.desc}</p>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <ArrowUpRight size={20} />
          </div>
        </motion.div> 

        <motion.div whileHover={{ y: -5 }} className="aspect-square bg-[#c7d2fe] rounded-[40px] p-8 flex flex-col justify-between shadow-sm">
          <h2 className="text-2xl uppercase tracking-tighter">{t.exploreTopics}</h2>
          <div className="flex flex-wrap gap-2">
            {t.categories.map((cat, i) => (
              <span key={i} className="px-3 py-1 bg-white/50 rounded-full text-[10px] font-bold uppercase text-black">{cat}</span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default BentoBlogGrid;