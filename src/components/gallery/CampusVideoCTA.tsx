"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media'; // Import de vos configurations média si nécessaire

const CampusVideoCTA = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].campusVideoCTA;

  // État pour basculer l'affichage
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Référence pour piloter la vidéo directement
  const videoRef = useRef<HTMLVideoElement>(null);

  // Déclenche la lecture dès que la balise vidéo est montée dans le DOM
  useEffect(() => {
    if (isPlaying && videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.error("La lecture automatique a été bloquée ou le fichier est introuvable :", error);
      });
    }
  }, [isPlaying]);

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto bg-[#f8f6f2] rounded-[60px_20px_60px_20px] p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden border border-slate-100">
        
        {/* Grille technique en fond */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-bg-cta" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#002d5b" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-bg-cta)" />
          </svg>
        </div>

        {/* Contenu textuel */}
        <div className="max-w-xl relative z-10">
          <h2 className="text-[#002d5b] text-3xl md:text-4xl font-bold mb-6 italic">
            {t.titlePrefix} <span className="text-[#e21e26]">{t.titleHighlight}</span> {t.titleSuffix}
          </h2>
          <p className="text-slate-600 text-lg mb-8 font-medium">
            {t.description}
          </p>
          <button className="bg-[#e21e26] text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-[#c41a21] transition-all transform hover:scale-105">
            {t.buttonText}
          </button>
        </div>

        {/* Zone Vidéo / Média Interactive */}
        <div className="relative group">
          <div 
            onClick={() => setIsPlaying(true)}
            className="w-64 h-64 md:w-96 md:h-80 bg-slate-200 rounded-[40px_100px_40px_100px] overflow-hidden shadow-2xl relative border-4 border-white cursor-pointer"
          >
            {isPlaying ? (
              /* --- BALISE VIDÉO AVEC CONTRÔLES ET REF ACTIVE --- */
              <video
                ref={videoRef}
                src={ACADEMY_MEDIA.videos.welcome || "/be-bright/campus-presentation.mp4"} // Assure-toi que la source est valide
                className="w-full h-full object-cover"
                controls
                playsInline
              />
            ) : (
              /* --- COUVERTURE AVEC IMAGE ET EFFET PROPAGATION --- */
              <>
                {/* Overlay z-index 20 au-dessus de l'image */}
                <div className="absolute inset-0 bg-[#002d5b]/20 group-hover:bg-[#002d5b]/10 transition-all duration-500 flex items-center justify-center z-20">
                  
                  {/* Effet d'onde/propagation douce de la couleur au survol */}
                  <div className="absolute w-20 h-20 bg-white/40 rounded-full scale-100 group-hover:scale-150 group-hover:opacity-0 transition-all duration-700 pointer-events-none" />
                  
                  {/* Bouton Play principal */}
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500 relative z-30">
                    <Play className="text-[#e21e26] fill-[#e21e26] ml-1 transition-colors duration-300" size={32} />
                  </div>
                </div>
                
                <Image 
                  src={ACADEMY_MEDIA.images.buildings || "/be-bright/buildings.jpeg"} 
                  alt={t.imageAlt || "Campus Be Bright"}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110 z-10"
                />
              </>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CampusVideoCTA;