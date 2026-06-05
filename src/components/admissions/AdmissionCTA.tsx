"use client";

import React from 'react';
import { Download } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import Link from 'next/link';

const AdmissionCTA = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].admissionCTA;

  return (
    <section className="py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto bg-[#e21e26] rounded-[60px_20px_60px_20px] p-16 text-white relative overflow-hidden">
        {/* Grille visible spécifique au bouton d'action */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid-cta" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-cta)" />
          </svg>
        </div>
        
        <div className="relative z-10 space-y-8">
          <h2 className="text-3xl md:text-5xl font-bold">
            {t.title}
          </h2>
          <p className="text-red-50 text-lg opacity-90 max-w-2xl mx-auto">
            {t.description}
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button className="bg-white text-[#e21e26] px-10 py-4 rounded-full font-bold shadow-lg hover:bg-slate-50 transition-all flex items-center gap-2">
              <Download size={20} /> {t.buttons.download}
            </button>
            <Link href="/contact">
  <button className="bg-[#002d5b] text-white px-10 py-4 rounded-full font-bold shadow-lg hover:bg-[#001d3b] transition-all flex items-center justify-center">
    {t.buttons.contact}
  </button>
</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdmissionCTA;