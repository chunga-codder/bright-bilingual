"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ClipboardCheck, CalendarDays, FileText } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const AdmissionProcess = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].admissionProcess;

  // Configuration structurelle et visuelle de la version académique d'origine
  const steps = [
    { 
      icon: <FileText />, 
      color: "bg-[#002d5b]", 
      grid: "stroke-white/10" 
    },
    { 
      icon: <CalendarDays />, 
      color: "bg-[#e21e26]", 
      grid: "stroke-white/20" 
    },
    { 
      icon: <ClipboardCheck />, 
      color: "bg-[#f8f6f2]", 
      grid: "stroke-[#002d5b]/10" 
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[#002d5b] text-3xl md:text-4xl font-bold mb-16 text-center">
          {t.sectionTitle}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.steps.map((step, i) => (
            <motion.div 
              key={i} 
              className={`relative p-10 h-[300px] rounded-[40px] overflow-hidden group ${steps[i].color} ${i === 2 ? 'text-[#002d5b]' : 'text-white'}`}
            >
              <div className="absolute inset-0 opacity-30">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id={`grid-step-${i}`} width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" className={steps[i].grid} strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#grid-step-${i})`} />
                </svg>
              </div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div className="text-3xl p-3 bg-white/10 w-fit rounded-xl backdrop-blur-md">
                  {steps[i].icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    {step.title}
                  </h3>
                  <p className="opacity-80 font-medium">
                    {step.desc}
                  </p>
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