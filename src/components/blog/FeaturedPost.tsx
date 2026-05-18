"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const FeaturedPost = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].featuredPost;

  return (
    <section className="px-6 mb-16 max-w-7xl mx-auto bg-[#0a0a0a]">
      <motion.div 
        whileHover={{ y: -5 }}
        className="relative bg-[#0d0d0d] rounded-[60px_20px_60px_20px] overflow-hidden min-h-[500px] flex flex-col md:flex-row items-stretch border border-white/5 shadow-2xl group cursor-pointer transition-all duration-300 hover:border-white/10"
      >
        {/* Effet subtil de halo rouge en arrière-plan se propageant au survol */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#e21e26]/0 to-[#e21e26]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

        {/* Grille technique en filigrane */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-featured" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-featured)" />
          </svg>
        </div>

        {/* CONTENEUR IMAGE */}
        <div className="relative w-full md:w-1/2 min-h-[350px]">
          <Image 
            src="/be-bright/blog-main.jpg" 
            alt={t.title} 
            fill 
            priority
            className="object-cover opacity-75 group-hover:opacity-90 group-hover:scale-[1.02] transition-all duration-700" 
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Masque dégradé pour adoucir la jonction sur mobile ou grand écran */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-transparent to-[#0d0d0d] via-transparent opacity-40" />
        </div>

        {/* CONTENEUR TEXTE */}
        <div className="relative z-10 w-full md:w-1/2 p-12 flex flex-col justify-center space-y-6">
          {/* Badge hautement visible avec lueur douce statique */}
          <span className="bg-[#e21e26] text-white px-5 py-1.5 rounded-full text-xs font-black uppercase tracking-widest w-fit shadow-[0_0_20px_rgba(226,30,38,0.3)]">
            {t.badge}
          </span>
          
          <h2 className="text-white text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none group-hover:text-white/90 transition-colors">
            {t.title}
          </h2>
          
          <p className="text-white/60 text-lg font-medium leading-relaxed">
            {t.description}
          </p>
          
          {/* CTA avec icône visible propageant sa couleur au survol */}
          <div className="flex items-center text-white font-black text-sm uppercase tracking-wider gap-2 group/link mt-2">
            <span>{t.readArticle}</span>
            <div className="p-2 bg-white/5 border border-white/10 rounded-full group-hover/link:bg-[#e21e26] group-hover/link:text-white group-hover/link:border-transparent transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.02)] group-hover/link:shadow-[0_0_20px_rgba(226,30,38,0.4)]">
              <ArrowUpRight size={18} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FeaturedPost;