"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const FeaturedPost = () => {
  return (
    <section className="px-6 mb-16 max-w-7xl mx-auto">
      <motion.div 
        whileHover={{ y: -5 }}
        className="relative bg-[#002d5b] rounded-[60px_20px_60px_20px] overflow-hidden min-h-[500px] flex flex-col md:flex-row items-stretch shadow-2xl group cursor-pointer"
      >
        {/* Grille visible sur le fond bleu */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%"><defs><pattern id="grid-featured" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill="url(#grid-featured)" /></svg>
        </div>

        <div className="relative w-full md:w-1/2 min-h-[300px]">
          <Image 
            src="/be-bright/blog-main.jpg" 
            alt="Article à la une" 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-700" 
          />
        </div>

        <div className="relative z-10 w-full md:w-1/2 p-12 flex flex-col justify-center space-y-6">
          <span className="bg-[#e21e26] text-white px-4 py-1 rounded-full text-sm font-bold w-fit">À LA UNE</span>
          <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">
            Retour sur la semaine de l'innovation bilingue 2026
          </h2>
          <p className="text-blue-100/70 text-lg">
            Nos élèves ont exploré de nouvelles manières d'apprendre en combinant technologie et créativité artistique...
          </p>
          <div className="flex items-center text-white font-bold gap-2 group/link">
            Lire l'article <ArrowUpRight className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default FeaturedPost;