"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

const AboutHero = () => {
  return (
    <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Texte de présentation */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h1 className="text-4xl md:text-6xl font-bold text-[#002d5b] tracking-tight">
            L'excellence au service de la <span className="text-[#e21e26]">créativité</span>.
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Fondée avec la vision de transformer le paysage éducatif, Be Bright Bilingual Academy est plus qu'une école. C'est un incubateur de talents où chaque enfant est encouragé à briller par sa propre lumière.
          </p>
          <p className="text-slate-600">
            Notre approche bilingue unique combine la rigueur académique internationale avec une sensibilisation artistique profonde.
          </p>
        </motion.div>

        {/* Conteneur de l'image avec correction structurelle */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative w-full"
        >
          {/* Conteneur principal de l'image */}
          <div className="relative aspect-square w-full bg-slate-200 rounded-[80px_20px_80px_20px] overflow-hidden shadow-2xl z-10">
            <Image 
              src="/be-bright/buildings.jpeg" 
              alt="Bâtiments de Be Bright Academy"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              className="object-cover transition-transform duration-500 hover:scale-105"
              // Si l'image échoue, on s'assure que le fond gris du parent montre que quelque chose est là
            />
          </div>

          {/* Bordure décorative en arrière-plan */}
          <div 
            className="absolute bg-[#f8f6f2] -top-6 -right-6 w-full h-full border-2 border-[#e21e26] rounded-[80px_20px_80px_20px] z-0" 
            aria-hidden="true"
          />
          
          {/* Décoration supplémentaire pour le style organique */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl -z-10 opacity-60" />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;