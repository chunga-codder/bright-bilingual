"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Globe, Palette, Cpu } from 'lucide-react'; 
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

const Features = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].home.featuresSection;

  // Structure des cartes couplée aux traductions et icônes Lucide
  const features = [
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: t.cards.academic.title,
      description: t.cards.academic.desc,
      color: "bg-blue-50 text-[#002d5b]",
      radius: "rounded-[60px_20px_60px_20px]" 
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: t.cards.bilingual.title,
      description: t.cards.bilingual.desc,
      color: "bg-red-50 text-[#e21e26]",
      radius: "rounded-[20px_60px_20px_60px]"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: t.cards.artistic.title,
      description: t.cards.artistic.desc,
      color: "bg-amber-50 text-amber-600",
      radius: "rounded-[60px_20px_60px_20px]"
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: t.cards.tech.title,
      description: t.cards.tech.desc,
      color: "bg-emerald-50 text-emerald-600",
      radius: "rounded-[20px_60px_20px_60px]"
    }
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            {t.titlePrefix}<span className="text-[#e21e26]">{t.titleHighlight}</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Layout Principal Asymétrique avec Perspective */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-stretch perspective-1000">
          
          {/* --- BLOC VIDÉO ÉLÉGANT & HARMONIEUX (Via Cloudinary) --- */}
          <motion.div
            initial={{ opacity: 0, x: -40, rotateY: -10 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", stiffness: 45 }}
            whileHover={{ scale: 1.02, rotateY: 2, z: 10 }}
            style={{ transformStyle: "preserve-3d" }}
            className="w-full min-h-[350px] lg:min-h-full rounded-[60px_20px_60px_20px] overflow-hidden bg-slate-900 border border-slate-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.2)] group relative"
          >
            <video 
              src={ACADEMY_MEDIA.videos.welcome3} 
              className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0"
              controls
              autoPlay
              muted
              loop
              playsInline
            />
            {/* Voile de gradient léger pour ancrer la vidéo dans la direction de la page */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none mix-blend-multiply" />
          </motion.div>

          {/* --- SOUS-GRILLE DES 4 CARTES EXISTANTES --- */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, rotateY: index % 2 === 0 ? -10 : 10, y: 30 }}
                whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 50 
                }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: index % 2 === 0 ? 5 : -5,
                  z: 20
                }}
                style={{ transformStyle: "preserve-3d" }}
                className={`p-10 ${feature.radius} bg-[#f8f6f2] border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.15)] transition-shadow duration-500 group relative flex flex-col items-center text-center`}
              >
                {/* Conteneur d'icône */}
                <div className={`w-20 h-20 rounded-2xl ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner`}>
                  {feature.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                  {feature.title}
                </h3>
                
                <p className="text-slate-600 text-base leading-relaxed">
                  {feature.description}
                </p>

                {/* Accent décoratif */}
                <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-transparent to-slate-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-full -z-10" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default Features;