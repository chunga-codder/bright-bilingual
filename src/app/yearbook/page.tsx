"use client";

import React from 'react';
import Image from 'next/image';
import { Calendar, Volume2, Award, Gift, Sparkles, Scissors, Monitor, HardHat } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ACADEMY_MEDIA } from '@/config/media';

const YearbookPage = () => {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  // Liste ordonnée chronologiquement (Septembre à Juin)
  const memories = [
    { id: 1, type: 'video', src: ACADEMY_MEDIA.videos.nurserySection, title: lang === 'fr' ? "Rentrée Scolaire" : "Back to School", description: lang === 'fr' ? "Découvrez les premiers pas et l'environnement chaleureux." : "Discover the first steps and the warm environment.", date: lang === 'fr' ? "Septembre" : "September", icon: Sparkles },
    { id: 4, type: 'image', src: ACADEMY_MEDIA.images.music, title: lang === 'fr' ? "Journée Musicale" : "Music Day", description: lang === 'fr' ? "Éveil artistique et initiation aux rythmes." : "Artistic awakening and introduction to rhythms.", date: lang === 'fr' ? "Novembre" : "November", icon: Volume2 },
    { id: 3, type: 'image', src: ACADEMY_MEDIA.images.classWithStudent, title: lang === 'fr' ? "Packs de Noël" : "Christmas Packs", description: lang === 'fr' ? "Bilan du premier trimestre au sein de notre médiathèque." : "First term review inside our media tech room.", date: lang === 'fr' ? "Décembre" : "December", icon: Gift },
    { id: 5, type: 'image', src: ACADEMY_MEDIA.images.techLearning, title: lang === 'fr' ? "Atelier Informatique" : "Tech Learning Lab", description: lang === 'fr' ? "Immersion technique et bases du numérique." : "Technical immersion and digital basics.", date: lang === 'fr' ? "Janvier" : "January", icon: Monitor },
    { id: 2, type: 'image', src: ACADEMY_MEDIA.images.journey, title: lang === 'fr' ? "Journée du 11 Février" : "February 11th", description: lang === 'fr' ? "Célébration de la jeunesse avec nos élèves." : "Celebrating Youth Day with our students.", date: lang === 'fr' ? "11 Février" : "February 11th", icon: Calendar },
    { id: 6, type: 'image', src: ACADEMY_MEDIA.images.stylish, title: lang === 'fr' ? "Atelier Couture" : "Sewing Workshop", description: lang === 'fr' ? "Développement de l'art manuel et textile." : "Developing manual and textile arts.", date: lang === 'fr' ? "Mars" : "March", icon: Scissors },
    { id: 7, type: 'video', src: ACADEMY_MEDIA.videos.activity, title: lang === 'fr' ? "Atelier Maçonnerie" : "Masonry Workshop", description: lang === 'fr' ? "Activités sur le terrain et art de bâtir." : "Field activities and the art of building.", date: lang === 'fr' ? "Avril" : "April", icon: HardHat },
    { id: 8, type: 'image', src: ACADEMY_MEDIA.images.diploma, title: lang === 'fr' ? "Fin d'Année" : "Graduation", description: lang === 'fr' ? "Remise solennelle des parchemins et diplômes." : "Solemn distribution of diplomas.", date: lang === 'fr' ? "Mai / Juin" : "May / June", icon: Award }
  ];

  return (
    <main className="min-h-screen bg-[#001f3f] text-white py-24 relative overflow-hidden font-sans">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#e21e26]/10 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="border-b border-white/10 pb-8 mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight">
            {lang === 'fr' ? 'Album Souvenir' : 'Yearbook'} {currentYear}
          </h1>
        </div>

        {/* Grille uniforme carrée */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {memories.map((post) => (
            <div key={post.id} className="space-y-4 group">
              {/* Conteneur Média Carré */}
              <div className="relative w-full aspect-square rounded-3xl overflow-hidden bg-slate-950 border border-white/10 shadow-xl">
                {post.type === 'video' ? (
                  <video src={post.src} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500" controls muted loop playsInline />
                ) : (
                  <Image src={post.src} alt={post.title} fill className="object-cover opacity-90 group-hover:scale-105 transition-all duration-500" />
                )}
                <span className="absolute top-4 right-4 bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest text-white px-3 py-1 rounded-full">
                  {post.date}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-slate-400">
                  <post.icon size={12} className="text-[#e21e26]" />
                  <span>{post.date}</span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{post.title}</h3>
                <p className="text-slate-300/80 text-sm line-clamp-2">{post.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

export default YearbookPage;