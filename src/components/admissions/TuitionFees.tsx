"use client";

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const TuitionFees = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].tuitionFees;

  return (
    <section className="py-20 bg-[#0a0a0a] text-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-[#0d0d0d] rounded-[40px] shadow-2xl overflow-hidden border border-white/5 relative">
          
          {/* Header du tableau avec effet de lueur subtile */}
          <div className="bg-gradient-to-r from-[#0d0d0d] via-[#e21e26]/10 to-[#0d0d0d] p-8 border-b border-white/5 text-center relative">
            <h2 className="text-2xl font-black uppercase tracking-widest text-[#e21e26] drop-shadow-[0_0_15px_rgba(226,30,38,0.3)]">
              {t.title}
            </h2>
          </div>

          <div className="p-8 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-4 text-xs font-black uppercase tracking-widest text-white/40">{t.headers.level}</th>
                  <th className="py-4 text-xs font-black uppercase tracking-widest text-white/40">{t.headers.registration}</th>
                  <th className="py-4 text-xs font-black uppercase tracking-widest text-[#e21e26]/80">{t.headers.tuition}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {t.levels.map((level, i) => (
                  <tr 
                    key={i} 
                    className="group transition-all duration-300 hover:bg-white/[0.02]"
                  >
                    {/* Nom du niveau scolaire */}
                    <td className="py-6 font-black uppercase tracking-tight text-white/80 group-hover:text-white transition-colors">
                      {level.name}
                    </td>
                    
                    {/* Frais d'inscription avec lueur douce au survol */}
                    <td className="py-6 font-semibold text-white/60 group-hover:text-white transition-colors">
                      {level.registration}
                    </td>
                    
                    {/* Scolarité annuelle mise en valeur par la propagation de la couleur */}
                    <td className="py-6 font-black text-lg text-[#e21e26] transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(226,30,38,0.5)]">
                      {level.tuition}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TuitionFees;