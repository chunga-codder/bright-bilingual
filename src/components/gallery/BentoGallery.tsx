"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';
import { Maximize2, Play, X, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';

// --- TYPAGE STRICT DES ÉLÉMENTS DE LA GALERIE ---
type MediaItem = {
  id: number;
  type: 'image' | 'video';
  src: string;
  className?: string;
};

type PatternItem = {
  id: number;
  type: 'pattern';
  color: string;
  grid: string;
  textColor: string;
  textKey: string;
  className?: string;
};

type GalleryItem = MediaItem | PatternItem;

// Structuration complète et typée de l'intégralité de tes médias Cloudinary (30 éléments)
const galleryItems: GalleryItem[] = [
  // --- Les 12 premiers éléments (Mise en page Bento premium initiale) ---
  { id: 1, type: 'image', src: ACADEMY_MEDIA.images.mediaTech, className: 'md:col-span-2 md:row-span-2' },
  { id: 2, type: 'pattern', color: 'bg-[#002d5b]', grid: 'stroke-white/20', textColor: 'text-white', textKey: 'p1' },
  { id: 3, type: 'image', src: ACADEMY_MEDIA.images.classWithStudent, className: 'md:col-span-1 md:row-span-1' },
  { id: 4, type: 'video', src: ACADEMY_MEDIA.videos.firstFloor, className: 'md:col-span-1 md:row-span-2' },
  { id: 5, type: 'pattern', color: 'bg-[#e21e26]', grid: 'stroke-white/20', textColor: 'text-white', textKey: 'p2' },
  { id: 6, type: 'image', src: ACADEMY_MEDIA.images.buildings, className: 'md:col-span-2 md:row-span-1' },
  { id: 7, type: 'pattern', color: 'bg-[#f8f6f2]', grid: 'stroke-[#002d5b]/10', textColor: 'text-[#002d5b]', textKey: 'p3' },
  { id: 8, type: 'image', src: ACADEMY_MEDIA.images.computerClass, className: 'md:col-span-1 md:row-span-1' },
  { id: 9, type: 'image', src: ACADEMY_MEDIA.images.toilet2, className: 'md:col-span-1 md:row-span-1' },
  { id: 10, type: 'video', src: ACADEMY_MEDIA.videos.playground, className: 'md:col-span-2 md:row-span-1' },
  { id: 11, type: 'image', src: ACADEMY_MEDIA.images.library, className: 'md:col-span-1 md:row-span-1' },
  { id: 12, type: 'pattern', color: 'bg-[#f8f6f2]', grid: 'stroke-[#e21e26]/10', textColor: 'text-[#002d5b]', textKey: 'p4', className: 'md:col-span-1 md:row-span-1' },

  // --- Suite du catalogue (Reste des images et vidéos) ---
  { id: 13, type: 'video', src: ACADEMY_MEDIA.videos.welcome3, className: 'md:col-span-1 md:row-span-1' },
  { id: 14, type: 'image', src: ACADEMY_MEDIA.images.music, className: 'md:col-span-1 md:row-span-1' },
  { id: 15, type: 'image', src: ACADEMY_MEDIA.images.music2, className: 'md:col-span-1 md:row-span-1' },
  { id: 16, type: 'image', src: ACADEMY_MEDIA.images.music3, className: 'md:col-span-1 md:row-span-1' },
  { id: 17, type: 'video', src: ACADEMY_MEDIA.videos.welcome, className: 'md:col-span-2 md:row-span-1' },
  { id: 18, type: 'image', src: ACADEMY_MEDIA.images.class, className: 'md:col-span-1 md:row-span-1' },
  { id: 19, type: 'image', src: ACADEMY_MEDIA.images.class0, className: 'md:col-span-1 md:row-span-1' },
  { id: 20, type: 'video', src: ACADEMY_MEDIA.videos.nurserySection, className: 'md:col-span-1 md:row-span-1' },
  { id: 21, type: 'video', src: ACADEMY_MEDIA.videos.primarySection, className: 'md:col-span-1 md:row-span-1' },
  { id: 22, type: 'image', src: ACADEMY_MEDIA.images.class3, className: 'md:col-span-2 md:row-span-1' },
  { id: 23, type: 'image', src: ACADEMY_MEDIA.images.class4, className: 'md:col-span-1 md:row-span-1' },
  { id: 24, type: 'image', src: ACADEMY_MEDIA.images.class5, className: 'md:col-span-1 md:row-span-1' }, 
  { id: 25, type: 'image', src: ACADEMY_MEDIA.images.class6, className: 'md:col-span-1 md:row-span-1' },
  { id: 26, type: 'video', src: ACADEMY_MEDIA.videos.activity, className: 'md:col-span-1 md:row-span-1' },
  { id: 27, type: 'image', src: ACADEMY_MEDIA.images.teacher, className: 'md:col-span-1 md:row-span-1' },
  { id: 28, type: 'image', src: ACADEMY_MEDIA.images.teacher2, className: 'md:col-span-1 md:row-span-1' },
  { id: 29, type: 'image', src: ACADEMY_MEDIA.images.outView, className: 'md:col-span-1 md:row-span-1' },
  { id: 30, type: 'image', src: ACADEMY_MEDIA.images.journey, className: 'md:col-span-1 md:row-span-1' }
];

// Extraction stricte et typée des fichiers médias physiques pour la Lightbox navigation
const mediaOnlyItems = galleryItems.filter((item): item is MediaItem => item.type === 'image' || item.type === 'video');

const BentoGallery = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].bentoGallery;

  // États de contrôle
  const [showAll, setShowAll] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = showAll ? galleryItems : galleryItems.slice(0, 12);

  const getPatternText = (key: string, index: number) => {
    if (t.items && typeof t.items === 'object' && !Array.isArray(t.items)) {
      return (t.items as Record<string, string>)[key] || '';
    }
    return Array.isArray(t.items) ? t.items[index]?.text : '';
  };

  const openLightbox = (itemSrc: string) => {
    const index = mediaOnlyItems.findIndex(media => media.src === itemSrc);
    if (index !== -1) setActiveIndex(index);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) {
      setActiveIndex(activeIndex === 0 ? mediaOnlyItems.length - 1 : activeIndex - 1);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeIndex !== null) {
      setActiveIndex(activeIndex === mediaOnlyItems.length - 1 ? 0 : activeIndex + 1);
    }
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto bg-white">
      
      {/* Grille Bento Dynamique */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
        {visibleItems.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: Math.min(i * 0.04, 0.25), duration: 0.6, type: "spring", stiffness: 60 }}
            className={`relative rounded-[40px] overflow-hidden shadow-sm border border-slate-100/80 group cursor-pointer ${item.className || ''}`}
            onClick={() => item.type !== 'pattern' && openLightbox(item.src)}
          >
            
            {/* --- RENDU 1 : IMAGES --- */}
            {item.type === 'image' && (
              <div className="relative w-full h-full">
                <Image
                  src={item.src}
                  alt={t.imageAlt || "Infrastructure Be Bright"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#002d5b]/0 group-hover:bg-[#002d5b]/20 transition-all duration-500 flex items-center justify-center">
                  <Maximize2 className="text-white opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-500 w-6 h-6" />
                </div>
              </div>
            )}

            {/* --- RENDU 2 : PREVIEWS VIDÉOS (En arrière-plan) --- */}
            {item.type === 'video' && (
              <div className="relative w-full h-full bg-slate-950">
                <video
                  src={item.src}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-90 transition-opacity duration-500"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 shadow-md group-hover:scale-110 transition-transform duration-500">
                    <Play size={16} fill="white" className="text-white ml-0.5" />
                  </div>
                </div>
              </div>
            )}

            {/* --- RENDU 3 : BLOCS TEXTES --- */}
            {item.type === 'pattern' && (
              <div className={`w-full h-full p-8 md:p-10 flex flex-col justify-end relative cursor-default ${item.color}`}>
                <div className="absolute inset-0 opacity-30">
                  <svg width="100%" height="100%">
                    <defs>
                      <pattern id={`grid-gal-${item.id}`} width="35" height="35" patternUnits="userSpaceOnUse">
                        <path d="M 35 0 L 0 0 0 35" fill="none" className={item.grid} strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-gal-${item.id})`} />
                  </svg>
                </div>
                <p className={`text-xl md:text-2xl font-black relative z-10 leading-tight tracking-tight uppercase ${item.textColor}`}>
                  {getPatternText(item.textKey, i)}
                </p>
              </div>
            )}

          </motion.div>
        ))}
      </div>

      {/* Bouton extensible de contrôle de la Galerie */}
      <div className="mt-16 flex justify-center">
        <button
          onClick={() => setShowAll(!showAll)}
          className="px-10 py-4 bg-slate-900 text-white rounded-full font-bold text-sm hover:bg-slate-800 shadow-lg hover:shadow-xl transition-all duration-300 tracking-wider uppercase"
        >
          {showAll 
            ? (lang === 'fr' ? 'Voir moins' : 'Show less') 
            : (lang === 'fr' ? `Voir toute la galerie (${galleryItems.length})` : `View full gallery (${galleryItems.length})`)}
        </button>
      </div>

      {/* --- VISIONNEUSE MODALE INTERACTIVE PREMIUM (LIGHTBOX) --- */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[9999] flex flex-col justify-center items-center p-4 md:p-10 select-none"
            onClick={() => setActiveIndex(null)}
          >
            {/* Bouton Fermer */}
            <button 
              className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white/20 text-white rounded-full flex items-center justify-center transition-colors border border-white/10 group z-50"
              onClick={() => setActiveIndex(null)}
            >
              <X size={22} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Écran Central de Projection */}
            <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden bg-black border border-white/5 shadow-2xl flex items-center justify-center">
              <AnimatePresence mode="wait">
                {mediaOnlyItems[activeIndex].type === 'image' ? (
                  <motion.div
                    key={mediaOnlyItems[activeIndex].src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Image
                      src={mediaOnlyItems[activeIndex].src}
                      alt="Academy View"
                      fill
                      className="object-contain"
                      priority
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={mediaOnlyItems[activeIndex].src}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full flex items-center justify-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Lecture interactive complète avec SON et CONTROLES au clic */}
                    <video
                      src={mediaOnlyItems[activeIndex].src}
                      className="w-full h-full object-contain"
                      controls
                      autoPlay
                      playsInline
                    />
                    <div className="absolute bottom-6 left-6 pointer-events-none bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg text-white text-xs font-bold flex items-center gap-2 border border-white/10">
                      <Volume2 size={14} />
                      <span>Audio activé</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation Tactile / Boutons Latéraux */}
            <button
              className="absolute left-4 md:left-8 w-14 h-14 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              onClick={handlePrev}
            >
              <ChevronLeft size={28} />
            </button>

            <button
              className="absolute right-4 md:right-8 w-14 h-14 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              onClick={handleNext}
            >
              <ChevronRight size={28} />
            </button>

            {/* Indexation de pagination */}
            <div className="absolute bottom-6 text-white/50 text-sm font-semibold tracking-widest">
              {activeIndex + 1} / {mediaOnlyItems.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default BentoGallery;