"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

// Structure de données de la galerie combinée avec les styles d'origine
const galleryItems = [
  { 
    id: 1, 
    type: 'image', 
    src: '/be-bright/mediatech.jpeg', 
    className: 'md:col-span-2 md:row-span-2' 
  },
  { 
    id: 2, 
    type: 'pattern', 
    color: 'bg-[#002d5b]', 
    grid: 'stroke-white/20', 
    textColor: 'text-white'
  },
  { 
    id: 3, 
    type: 'image', 
    src: '/be-bright/student.jpeg', 
    className: 'md:col-span-1 md:row-span-1' 
  },
  { 
    id: 4, 
    type: 'image', 
    src: '/be-bright/relaxation.jpeg', 
    className: 'md:col-span-1 md:row-span-2' 
  },
  { 
    id: 5, 
    type: 'pattern', 
    color: 'bg-[#e21e26]', 
    grid: 'stroke-white/20', 
    textColor: 'text-white'
  },
  { 
    id: 6, 
    type: 'image', 
    src: '/be-bright/room.jpeg', 
    className: 'md:col-span-2 md:row-span-1' 
  },
  { 
    id: 7, 
    type: 'pattern', 
    color: 'bg-[#f8f6f2]', 
    grid: 'stroke-[#002d5b]/10', 
    textColor: 'text-[#002d5b]'
  },
  { 
    id: 8, 
    type: 'image', 
    src: '/be-bright/suitespace.jpeg', 
    className: 'md:col-span-1 md:row-span-1' 
  },
  { 
    id: 9, 
    type: 'image', 
    src: '/be-bright/toilet.jpeg', 
    className: 'md:col-span-1 md:row-span-1' 
  },
  { 
    id: 10, 
    type: 'pattern', 
    color: 'bg-[#f8f6f2]', 
    grid: 'stroke-[#e21e26]/10', 
    textColor: 'text-[#002d5b]',
    className: 'md:col-span-2 md:row-span-1' 
  },
];

const BentoGallery = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].bentoGallery;

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
        {galleryItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            className={`relative rounded-[40px] overflow-hidden shadow-sm border border-slate-100 ${item.className || ''}`}
          >
            {item.type === 'image' ? (
              <div className="relative w-full h-full group">
                <Image
                  src={item.src!}
                  alt={t.imageAlt || "Infrastructure Be Bright"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay subtil au survol pour les photos */}
                <div className="absolute inset-0 bg-[#002d5b]/0 group-hover:bg-[#002d5b]/10 transition-colors duration-500" />
              </div>
            ) : (
              <div className={`w-full h-full p-10 flex flex-col justify-end relative ${item.color}`}>
                {/* --- GRILLE TECHNIQUE VISIBLE --- */}
                <div className="absolute inset-0 opacity-40">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id={`grid-gal-${i}`} width="35" height="35" patternUnits="userSpaceOnUse">
                        <path 
                          d="M 35 0 L 0 0 0 35" 
                          fill="none" 
                          className={item.grid} 
                          strokeWidth="1" 
                        />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-gal-${i})`} />
                  </svg>
                </div>

                {/* Texte du bloc Pattern traduit dynamiquement */}
                <p className={`text-2xl font-bold relative z-10 leading-tight tracking-tight ${item.textColor}`}>
                  {t.items[i]?.text}
                </p>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BentoGallery;