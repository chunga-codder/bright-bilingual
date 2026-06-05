"use client";

import React from 'react';
import Image from 'next/image';
import { 
  ShieldCheck, 
  UserCheck, 
  GraduationCap, 
  BookOpen, 
  Scissors, 
  Baby, 
  Sparkles, 
  Smile, 
  Compass,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ACADEMY_MEDIA } from '@/config/media';

export default function TeamPage() {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  const leader = {
    name: "Ms Azieh Irene Mangwi",
    roleFr: "Directrice & Coordinatrice Générale",
    roleEn: "Manager and Coordinator",
    location: "Bonaberi Ngwelle",
    image: ACADEMY_MEDIA.images.staff.coordinator,
    icon: ShieldCheck,
    quoteFr: "Guider Be Bright Bilingual Academy avec une vision claire, un dévouement absolu et une coordination rigoureuse pour mener chaque enfant vers l'excellence.",
    quoteEn: "Leading Be Bright Bilingual Academy with vision, dedication, and providing unwavering school coordination to unlock every child's ultimate potential."
  };

  const staffMembers = [
    {
      id: 1,
      name: "Sir Enjeck Honore Magloire Angyioka",
      roleFr: "Enseignant - Classe de CM2 (Grade 6)",
      roleEn: "Grade 6 Teacher",
      image: ACADEMY_MEDIA.images.staff.grade6,
      icon: GraduationCap,
      quoteFr: "Développer l'esprit critique, stimuler la curiosité intellectuelle et bâtir une confiance inébranlable chez nos futurs leaders.",
      quoteEn: "Unlocking critical thinking, inspiring intellectual curiosity, and building unwavering confidence in our future leaders."
    },
    {
      id: 2,
      name: "Lemnwi Miniva",
      roleFr: "Enseignante - Petite Section (Kinder One)",
      roleEn: "Kinder One Teacher",
      image: ACADEMY_MEDIA.images.staff.bbba,
      icon: Baby,
      quoteFr: "Nourrir la joie d'apprendre dès le premier âge et structurer avec douceur les compétences fondamentales de nos tout-petits.",
      quoteEn: "Nurturing the pure joy of learning and fostering essential foundational skills in our smallest, brightest learners."
    },
    {
      id: 3,
      name: "Che Larissa Ndum",
      roleFr: "Enseignante - Classe de CP (Grade 1)",
      roleEn: "Grade 1 Teacher",
      image: ACADEMY_MEDIA.images.staff.grade1,
      icon: BookOpen,
      quoteFr: "Éveiller l'amour de la lecture, consolider l'alphabétisation précoce et ancrer une passion durable pour la découverte.",
      quoteEn: "Guiding early literacy with care, strengthening core abilities, and building a lifelong love for knowledge."
    },
    {
      id: 4,
      name: "Arouna Mbougeh Dorian",
      roleFr: "Éducateur & Enseignant - Classe de CM1 (Grade 4)",
      roleEn: "Educator, Grade Four Teacher",
      image: ACADEMY_MEDIA.images.staff.grade4,
      icon: Compass,
      quoteFr: "Cultiver la créativité, encourager une exploration active et inculquer un état d'esprit positif face aux défis.",
      quoteEn: "Cultivating curiosity, encouraging active creative exploration, and fostering a positive mindset for every challenge."
    },
    {
      id: 5,
      name: "Elange Elange Fridoline Mbeng",
      roleFr: "Enseignante - Moyenne Section (Kindergarten 2)",
      roleEn: "Kindergarten 2 Class Teacher",
      image: ACADEMY_MEDIA.images.staff.kindergarten,
      icon: Smile,
      quoteFr: "Créer un havre imaginaire sécurisant propice à l'épanouissement social, à la socialisation et à l'autonomie.",
      quoteEn: "Creating an imaginative, secure haven for structured play, social development, and early autonomy."
    },
    {
      id: 6,
      name: "Lontum Emmanuela Leinteng",
      roleFr: "Enseignante de CE2 (Grade 3) & Arts Manuels",
      roleEn: "Grade Three Teacher & Needlework Specialist",
      image: ACADEMY_MEDIA.images.staff.grade3Needlework,
      icon: Scissors,
      quoteFr: "Transmettre des compétences de vie précieuses à travers la couture et catalyser l'expression artistique manuelle.",
      quoteEn: "Teaching valuable, practical life skills through needlework and sewing while catalyzing raw artistic expression."
    },
    {
      id: 7,
      name: "Mr Tambi Maurice",
      roleFr: "Coach Pédagogique",
      roleEn: "Pedagogic Coach of BBBA",
      image: ACADEMY_MEDIA.images.staff.pedagogicCoach,
      icon: UserCheck,
      quoteFr: "Inculquer l'excellence académique, encadrer le corps professoral et optimiser nos pratiques pédagogiques pour la réussite de tous.",
      quoteEn: "Mentoring instructional excellence, guiding pedagogical practices, and enhancing school-wide academic success."
    }
  ];

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-slate-950 py-28 px-6 md:px-12 relative overflow-hidden font-sans">
      
      {/* Lignes architecturales asymétriques ultra-discrètes pour structurer l'espace blanc */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-neutral-300" />
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-neutral-300" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-28">
        
        {/* --- EN-TÊTE INTRODUCTIF ÉPURÉ & PRESTIGE --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-neutral-200 pb-12">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#e21e26]">
              <Sparkles size={14} />
              <span>{lang === 'fr' ? `FACULTÉ PÉDAGOGIQUE // ${currentYear}` : `PEDAGOGICAL FACULTY // ${currentYear}`}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight text-slate-950 leading-[1.05]">
              {lang === 'fr' ? 'L\'excellence forgée par la passion' : 'Excellence forged by passion'}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pt-8">
            <p className="text-neutral-500 font-light text-sm md:text-base leading-relaxed">
              {lang === 'fr' 
                ? "Découvrez les visages et les esprits dévoués qui guident au quotidien la Be Bright Bilingual Academy vers les plus hauts standards d'accomplissement." 
                : "Meet the dedicated minds guiding Be Bright Bilingual Academy toward the highest standards of holistic development every single day."}
            </p>
          </div>
        </div>

        {/* --- CARTE LEADER REVISITÉE (Inspirée par image_a7a5a5.png) --- */}
        <div className="max-w-4xl mx-auto bg-white border border-neutral-200/60 rounded-2xl p-8 md:p-10 shadow-sm hover:shadow-md transition-all duration-500 relative group">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-10">
            
            {/* Conteneur Portrait Circulaire avec Couleur Directe sur Mobile */}
            <div className="relative w-36 h-36 md:w-40 md:h-40 rounded-full bg-white p-1 shadow-md border border-neutral-100 flex-shrink-0">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-neutral-50 grayscale-0 md:grayscale group-hover:grayscale-0 transition-all duration-700 ease-out">
                <Image 
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
              {/* Badge de vérification bleu positionné selon image_a7a5a5.png */}
              <div className="absolute bottom-1 right-2 bg-white rounded-full p-0.5 shadow-sm">
                <div className="bg-[#007FFF] text-white p-1.5 rounded-full flex items-center justify-center">
                  <CheckCircle2 size={16} fill="currentColor" className="text-white stroke-[3]" />
                </div>
              </div>
            </div>

            {/* Alignement des Informations Textuelles Épurées */}
            <div className="flex-1 space-y-3 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3 justify-center md:justify-start">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-950 font-sans">
                  {leader.name}
                </h2>
                {/* Pastille d'état verte discrète issue du modèle */}
                <span className="w-2.5 h-2.5 bg-[#00CC66] rounded-full self-center hidden md:inline-block" />
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                <span className="text-[#e21e26] font-bold">
                  {lang === 'fr' ? leader.roleFr : leader.roleEn}
                </span>
                <span className="hidden md:inline text-neutral-300">•</span>
                <div className="flex items-center gap-1">
                  <MapPin size={12} className="text-neutral-400" />
                  <span>{leader.location}</span>
                </div>
              </div>

              <p className="text-neutral-500 font-light text-sm md:text-base leading-relaxed italic pt-2 border-t border-neutral-100 mt-4">
                "{lang === 'fr' ? leader.quoteFr : leader.quoteEn}"
              </p>
            </div>
          </div>
        </div>

        {/* --- GRILLE MASONRY RECALIBRÉE ET RESPONSIVE (Moins saturée, max-w-6xl) --- */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {staffMembers.map((member) => {
            const IconComponent = member.icon;
            return (
              <div 
                key={member.id} 
                className="break-inside-avoid group relative bg-white border border-neutral-200/80 rounded-2xl overflow-hidden transition-all duration-500 hover:border-neutral-400 hover:shadow-md flex flex-col justify-between"
              >
                {/* Cadre de l'image artistique avec Couleur Directe sur Mobile */}
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-50 border-b border-neutral-200/60 grayscale-0 md:grayscale group-hover:grayscale-0 transition-all duration-1000 ease-out">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover object-top transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/30 via-transparent to-transparent opacity-40" />
                  
                  {/* Icône flottante à propagation chromatique douce */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md border border-neutral-200 p-2.5 rounded-full shadow-sm transition-all duration-500 group-hover:bg-[#e21e26]/10 group-hover:border-[#e21e26]/20">
                    <IconComponent size={16} className="text-neutral-400 group-hover:text-[#e21e26] transition-colors duration-500" />
                  </div>
                </div>

                {/* Section descriptive de l'éducateur */}
                <div className="p-6 bg-white relative">
                  <div className="space-y-1 mb-4">
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif tracking-tight font-bold text-lg text-slate-950 uppercase italic leading-none">
                        {member.name.split(' ').slice(0, 3).join(' ')}
                      </span>
                      <CheckCircle2 className="text-blue-600 flex-shrink-0" size={14} />
                    </div>
                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block pt-0.5">
                      {lang === 'fr' ? member.roleFr : member.roleEn}
                    </span>
                  </div>
                  
                  <p className="text-neutral-500 text-xs md:text-sm font-light leading-relaxed italic border-t border-neutral-100 pt-3">
                    "{lang === 'fr' ? member.quoteFr : member.quoteEn}"
                  </p>
                </div>

                {/* Trait de soulignement minimaliste et cinétique en bas */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#e21e26] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>

      </div>
    </main>
  );
}