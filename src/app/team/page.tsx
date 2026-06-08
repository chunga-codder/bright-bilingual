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
  Smile, 
  Compass,
  FileText,
  Monitor
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ACADEMY_MEDIA } from '@/config/media';

export default function TeamPage() {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  const allStaff = [
    {
      id: 0,
      name: "MS AZIEH IRENE MANGWI",
      roleFr: "DIRECTRICE & COORDINATRICE GÉNÉRALE",
      roleEn: "MANAGER AND COORDINATOR",
      image: ACADEMY_MEDIA.images.staff.coordinator,
      icon: ShieldCheck,
      quoteFr: "GUIDER BE BRIGHT BILINGUAL ACADEMY AVEC UNE VISION CLAIRE ET UN DÉVOUEMENT ABSOLU VERS L'EXCELLENCE.",
      quoteEn: "LEADING BE BRIGHT BILINGUAL ACADEMY WITH VISION, DEDICATION, AND UNWAVERING COORDINATION."
    },
    {
      id: 1,
      name: "SIR ENJECK HONORE MAGLOIRE ANG YIOKA",
      roleFr: "ENSEIGNANT - CLASSE DE CM2 (GRADE 6)",
      roleEn: "GRADE 6 TEACHER",
      image: ACADEMY_MEDIA.images.staff.grade6,
      icon: GraduationCap,
      quoteFr: "DÉVELOPPER L'ESPRIT CRITIQUE ET BÂTIR UNE CONFIANCE INÉBRANLABLE CHEZ NOS FUTURS LEADERS.",
      quoteEn: "UNLOCKING CRITICAL THINKING AND BUILDING UNWAVERING CONFIDENCE IN OUR FUTURE LEADERS."
    },
    {
      id: 2,
      name: "LEMNWI MINIVA",
      roleFr: "ENSEIGNANTE - PETITE SECTION (KINDER ONE)",
      roleEn: "KINDER ONE TEACHER",
      image: ACADEMY_MEDIA.images.staff.bbba,
      icon: Baby,
      quoteFr: "NOURRIR LA JOIE D'APPRENDRE DÈS LE PREMIER ÂGE ET STRUCTURER LES COMPÉTENCES FONDAMENTALES.",
      quoteEn: "NURTURING THE JOY OF LEARNING AND FOSTERING ESSENTIAL FOUNDATIONAL SKILLS."
    },
    {
      id: 3,
      name: "CHE LARISSA NDUM",
      roleFr: "ENSEIGNANTE - CLASSE DE CP (GRADE 1)",
      roleEn: "GRADE 1 TEACHER",
      image: ACADEMY_MEDIA.images.staff.grade1,
      icon: BookOpen,
      quoteFr: "ÉVEILLER L'AMOUR DE LA LECTURE ET ANCRER UNE PASSION DURABLE POUR LA DÉCOUVERTE.",
      quoteEn: "GUIDING EARLY LITERACY AND BUILDING A LIFELONG LOVE FOR KNOWLEDGE."
    },
    {
      id: 4,
      name: "AROUNA MBOUGEH DORIAN",
      roleFr: "ÉDUCATEUR & ENSEIGNANT - CLASSE DE CM1 (GRADE 4)",
      roleEn: "EDUCATOR, GRADE FOUR TEACHER",
      image: ACADEMY_MEDIA.images.staff.grade4,
      icon: Compass,
      quoteFr: "CULTIVER LA CRÉATIVITÉ ET ENCOURAGER UNE EXPLORATION ACTIVE FACE AUX DÉFIS.",
      quoteEn: "CULTIVATING CURIOSITY AND FOSTERING A POSITIVE MINDSET FOR EVERY CHALLENGE."
    },
    {
      id: 5,
      name: "ELANGE ELANGE FRIDOLINE MBENG",
      roleFr: "ENSEIGNANTE - MOYENNE SECTION (KINDERGARTEN 2)",
      roleEn: "KINDERGARTEN 2 CLASS TEACHER",
      image: ACADEMY_MEDIA.images.staff.kindergarten,
      icon: Smile,
      quoteFr: "CRÉER UN HAVRE IMAGINAIRE SÉCURISANT PROPICE À L'ÉPANOUISSEMENT SOCIAL ET À L'AUTONOMIE.",
      quoteEn: "CREATING AN IMAGINATIVE, SECURE HAVEN FOR SOCIAL DEVELOPMENT AND EARLY AUTONOMY."
    },
    {
      id: 6,
      name: "LONTUM EMMANUELA LEINTENG",
      roleFr: "ENSEIGNANTE DE CE2 (GRADE 3) & ARTS MANUELS",
      roleEn: "GRADE THREE TEACHER & NEEDLEWORK SPECIALIST",
      image: ACADEMY_MEDIA.images.staff.grade3Needlework,
      icon: Scissors,
      quoteFr: "TRANSMETTRE DES COMPÉTENCES DE VIE PRÉCIEUSES ET CATALYSER L'EXPRESSION ARTISTIQUE.",
      quoteEn: "TEACHING VALUABLE, PRACTICAL LIFE SKILLS AND CATALYZING ARTISTIC EXPRESSION."
    },
    {
      id: 7,
      name: "MR TAMBI MAURICE",
      roleFr: "COACH PÉDAGOGIQUE",
      roleEn: "PEDAGOGIC COACH OF BBBA",
      image: ACADEMY_MEDIA.images.staff.pedagogicCoach,
      icon: UserCheck,
      quoteFr: "INCULQUER L'EXCELLENCE ACADÉMIQUE ET OPTIMISER NOS PRATIQUES PÉDAGOGIQUES.",
      quoteEn: "MENTORING INSTRUCTIONAL EXCELLENCE AND ENHANCING SCHOOL-WIDE ACADEMIC SUCCESS."
    },
    {
      id: 8,
      name: "Grace Ache Makam",
      roleFr: "SECRÉTAIRE",
      roleEn: "SECRETARY",
      image: ACADEMY_MEDIA.images.staff.secretary,
      icon: FileText,
      quoteFr: "ORGANISER LE FONCTIONNEMENT DE L'ÉCOLE ET SUPPORTER LES ÉLÈVES DANS LEURS APPRENTISSAGES.",
      quoteEn: "ORGANIZING THE SCHOOL'S OPERATIONS AND SUPPORTING STUDENTS IN THEIR LEARNING JOURNEY."
    },
    {
      id: 9,
      name: "Sir Ramson",
      roleFr: "ENSEIGNANT DE TECHNOLOGIE & INFORMATIQUE",
      roleEn: "TECHNOLOGY & COMPUTER SCIENCE TEACHER",
      image: ACADEMY_MEDIA.images.staff.ictTeacher,
      icon: Monitor,
      quoteFr: "PROMOUVOIR L'EXCELLENCE DANS L'ENSEIGNEMENT DE LA TECHNOLOGIE ET DE L'INFORMATIQUE.",
      quoteEn: "PROMOTING EXCELLENCE IN TECHNOLOGY AND COMPUTER SCIENCE EDUCATION."
    }
  ];

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-slate-950 py-28 px-6 md:px-12 relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto space-y-20">
        
        {/* --- EN-TÊTE CENTRÉ --- */}
        <div className="flex flex-col items-center text-center space-y-6 border-b border-neutral-200 pb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#e21e26]">
            {lang === 'fr' ? `FACULTÉ PÉDAGOGIQUE // ${currentYear}` : `PEDAGOGICAL FACULTY // ${currentYear}`}
          </span>
          <h1 className="text-4xl md:text-7xl font-serif tracking-tight text-slate-950 leading-[1.05] uppercase">
            {lang === 'fr' ? 'L\'EXCELLENCE FORGÉE PAR LA PASSION' : 'EXCELLENCE FORGED BY PASSION'}
          </h1>
          <p className="text-neutral-500 font-bold text-base md:text-xl max-w-2xl leading-relaxed uppercase">
            {lang === 'fr' 
              ? "DÉCOUVREZ LES VISAGES ET LES ESPRITS DÉVOUÉS QUI GUIDENT AU QUOTIDIEN LA BE BRIGHT BILINGUAL ACADEMY." 
              : "MEET THE DEDICATED MINDS GUIDING BE BRIGHT BILINGUAL ACADEMY TOWARD EXCELLENCE EVERY SINGLE DAY."}
          </p>
        </div>

        {/* --- GRILLE MASONRY UNIFIÉE --- */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {allStaff.map((member) => {
            const IconComponent = member.icon;
            return (
              <div key={member.id} className="break-inside-avoid bg-white border border-neutral-200 rounded-2xl overflow-hidden hover:shadow-md transition-all group">
                <div className="relative w-full aspect-[4/5] bg-neutral-100 overflow-hidden">
                  <Image 
                    src={member.image} 
                    alt={member.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 p-2 rounded-full shadow-sm border border-neutral-100">
                    <IconComponent size={16} className="text-[#e21e26]" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg text-slate-950">{member.name}</h3>
                  <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest pt-1">
                    {lang === 'fr' ? member.roleFr : member.roleEn}
                  </p>
                  <p className="text-neutral-500 text-sm italic pt-3 border-t mt-3 leading-relaxed font-bold">
                    "{lang === 'fr' ? member.quoteFr : member.quoteEn}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}