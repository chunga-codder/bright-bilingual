"use client";

import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';

const CampusVideoCTA = () => {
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

        <div className="max-w-xl relative z-10">
          <h2 className="text-[#002d5b] text-3xl md:text-4xl font-bold mb-6 italic">
            Prêt à visiter notre <span className="text-[#e21e26]">campus</span> en personne ?
          </h2>
          <p className="text-slate-600 text-lg mb-8 font-medium">
            Rien ne remplace une visite guidée pour ressentir l'énergie qui règne à Be Bright.
          </p>
          <button className="bg-[#e21e26] text-white px-8 py-4 rounded-full font-bold shadow-xl hover:bg-[#c41a21] transition-all transform hover:scale-105">
            Réserver une visite
          </button>
        </div>

        <div className="relative group cursor-pointer">
            {/* 1. VERIFICATION : Le parent doit avoir 'relative' et des dimensions définies pour 'fill' */}
            <div className="w-64 h-64 md:w-96 md:h-80 bg-slate-200 rounded-[40px_100px_40px_100px] overflow-hidden shadow-2xl relative border-4 border-white">
                
                {/* Overlay z-index 20 pour être au-dessus de l'image */}
                <div className="absolute inset-0 bg-[#002d5b]/20 group-hover:bg-[#002d5b]/10 transition-all flex items-center justify-center z-20">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <Play className="text-[#e21e26] fill-[#e21e26] ml-1" size={32} />
                    </div>
                </div>
                
                {/* 2. VERIFICATION : Chemin source et priorité */}
                <Image 
                  src="/be-bright/buildings.jpeg" 
                  alt="Aperçu du campus"
                  fill
                  priority // Charge l'image immédiatement
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110 z-10"
                />
            </div>
        </div>
      </div>
    </section>
  );
};

export default CampusVideoCTA;