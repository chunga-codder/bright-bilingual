"use client";

import React from 'react';
import { Bus, Utensils, Clock } from 'lucide-react';

const ServiceFeatures = () => {
  return (
    <section className="py-20 bg-[#002d5b] text-white overflow-hidden relative">
      {/* Grille massive en arrière-plan */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%"><defs><pattern id="grid-features" width="60" height="60" patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill="url(#grid-features)" /></svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <Utensils className="mx-auto text-[#e21e26]" size={40} />
            <h3 className="text-xl font-bold">Cantine Équilibrée</h3>
            <p className="text-blue-100/70">Des repas sains préparés quotidiennement pour une croissance optimale.</p>
          </div>
          <div className="space-y-4">
            <Bus className="mx-auto text-[#e21e26]" size={40} />
            <h3 className="text-xl font-bold">Transport Sécurisé</h3>
            <p className="text-blue-100/70">Un service de ramassage scolaire couvrant les zones clés de la ville.</p>
          </div>
          <div className="space-y-4">
            <Clock className="mx-auto text-[#e21e26]" size={40} />
            <h3 className="text-xl font-bold">Garderie Étendue</h3>
            <p className="text-blue-100/70">Un accueil périscolaire flexible pour accompagner les parents actifs.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFeatures;