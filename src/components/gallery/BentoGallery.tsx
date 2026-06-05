"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { ACADEMY_MEDIA } from '@/config/media';
import { Maximize2, Play, X } from 'lucide-react';

// --- TYPES ---
type MediaItem = { id: number; type: 'image' | 'video'; src: string; };

const allItems: MediaItem[] = [
  // Images
  { id: 1, type: 'image', src: ACADEMY_MEDIA.images.mediaTech },
  { id: 3, type: 'image', src: ACADEMY_MEDIA.images.classWithStudent },
  { id: 6, type: 'image', src: ACADEMY_MEDIA.images.buildings },
  { id: 8, type: 'image', src: ACADEMY_MEDIA.images.computerClass },
  { id: 9, type: 'image', src: ACADEMY_MEDIA.images.toilet2 },
  { id: 11, type: 'image', src: ACADEMY_MEDIA.images.library },
  { id: 14, type: 'image', src: ACADEMY_MEDIA.images.music },
  { id: 15, type: 'image', src: ACADEMY_MEDIA.images.music2 },
  { id: 16, type: 'image', src: ACADEMY_MEDIA.images.music3 },
  { id: 18, type: 'image', src: ACADEMY_MEDIA.images.class },
  { id: 19, type: 'image', src: ACADEMY_MEDIA.images.class0 },
  { id: 22, type: 'image', src: ACADEMY_MEDIA.images.class3 },
  { id: 23, type: 'image', src: ACADEMY_MEDIA.images.class4 },
  { id: 24, type: 'image', src: ACADEMY_MEDIA.images.class5 },
  { id: 25, type: 'image', src: ACADEMY_MEDIA.images.class6 },
  { id: 27, type: 'image', src: ACADEMY_MEDIA.images.teacher },
  { id: 28, type: 'image', src: ACADEMY_MEDIA.images.teacher2 },
  { id: 29, type: 'image', src: ACADEMY_MEDIA.images.outView },
  { id: 30, type: 'image', src: ACADEMY_MEDIA.images.journey },
  // Vidéos
  { id: 4, type: 'video', src: ACADEMY_MEDIA.videos.firstFloor },
  { id: 10, type: 'video', src: ACADEMY_MEDIA.videos.playground },
  { id: 13, type: 'video', src: ACADEMY_MEDIA.videos.welcome3 },
  { id: 17, type: 'video', src: ACADEMY_MEDIA.videos.welcome },
  { id: 20, type: 'video', src: ACADEMY_MEDIA.videos.nurserySection },
  { id: 21, type: 'video', src: ACADEMY_MEDIA.videos.primarySection },
  { id: 26, type: 'video', src: ACADEMY_MEDIA.videos.activity }
];

const BentoGallery = () => {
  const { lang } = useLanguage();
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = showAll ? allItems : allItems.slice(0, 12);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto bg-white">
      {/* Grille Médias (Images d'abord, puis vidéos) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {visibleItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative aspect-square rounded-[40px] overflow-hidden shadow-sm border border-slate-100 group cursor-pointer"
            onClick={() => setActiveIndex(i)}
          >
            {item.type === 'image' ? (
              <div className="relative w-full h-full">
                <Image src={item.src} alt="Gallery" fill sizes="33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#002d5b]/0 group-hover:bg-[#002d5b]/20 flex items-center justify-center">
                  <Maximize2 className="text-white opacity-0 group-hover:opacity-100 transition-all w-8 h-8" />
                </div>
              </div>
            ) : (
              <div className="relative w-full h-full bg-slate-950">
                <video src={item.src} className="w-full h-full object-cover opacity-75" autoPlay muted loop playsInline />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                    <Play size={20} fill="white" className="text-white ml-1" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <button onClick={() => setShowAll(!showAll)} className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-slate-800 transition-all uppercase tracking-wider">
          {showAll ? (lang === 'fr' ? 'Voir moins' : 'Show less') : (lang === 'fr' ? `Voir toute la galerie (${allItems.length})` : `View full gallery (${allItems.length})`)}
        </button>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[9999] flex flex-col justify-center items-center p-4" onClick={() => setActiveIndex(null)}>
            <button className="absolute top-6 right-6 w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center" onClick={() => setActiveIndex(null)}><X size={22} /></button>
            <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-black shadow-2xl flex items-center justify-center">
              {visibleItems[activeIndex].type === 'image' ? (
                <Image src={visibleItems[activeIndex].src} alt="View" fill className="object-contain" />
              ) : (
                <video src={visibleItems[activeIndex].src} className="w-full h-full object-contain" controls autoPlay playsInline />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BentoGallery;