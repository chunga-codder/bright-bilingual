"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, CalendarDays, FileText } from 'lucide-react';

const steps = [
  { title: "1. Dossier", desc: "Remplissez le formulaire d'inscription en ligne ou sur place.", icon: <FileText />, color: "bg-[#002d5b]", grid: "stroke-white/10" },
  { title: "2. Entretien", desc: "Rencontre avec la direction et évaluation de l'enfant.", icon: <CalendarDays />, color: "bg-[#e21e26]", grid: "stroke-white/20" },
  { title: "3. Validation", desc: "Confirmation de l'admission et paiement des frais initiaux.", icon: <ClipboardCheck />, color: "bg-[#f8f6f2]", grid: "stroke-[#002d5b]/10" },
];

const AdmissionProcess = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[#002d5b] text-3xl md:text-4xl font-bold mb-16 text-center">Processus d'admission</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <motion.div key={i} className={`relative p-10 h-[300px] rounded-[40px] overflow-hidden group ${step.color} ${i === 2 ? 'text-[#002d5b]' : 'text-white'}`}>
              <div className="absolute inset-0 opacity-30">
                <svg width="100%" height="100%"><defs><pattern id={`grid-step-${i}`} width="30" height="30" patternUnits="userSpaceOnUse"><path d="M 30 0 L 0 0 0 30" fill="none" className={step.grid} strokeWidth="1" /></pattern></defs><rect width="100%" height="100%" fill={`url(#grid-step-${i})`} /></svg>
              </div>
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="text-3xl p-3 bg-white/10 w-fit rounded-xl backdrop-blur-md">{step.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="opacity-80 font-medium">{step.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdmissionProcess;