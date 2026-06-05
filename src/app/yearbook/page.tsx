"use client";

import React from 'react';
import Image from 'next/image';
import { Calendar, Volume2, Award, Gift, Sparkles, Scissors, Monitor, HardHat } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { ACADEMY_MEDIA } from '@/config/media';

const YearbookPage = () => {
  const { lang } = useLanguage();
  
  // Récupération dynamique de l'année en cours basée sur la date système
  const currentYear = new Date().getFullYear();

  // Liste ordonnée et cohérente des événements scolaires réels avec les médias associés et traductions complètes
  const memories = [
    {
      id: 1,
      type: 'video',
      src: ACADEMY_MEDIA.videos.nurserySection,
      title: lang === 'fr' ? "Rentrée Scolaire & Présentation" : "Back to School & Overview",
      description: lang === 'fr' ? "Découvrez les premiers pas et l'environnement chaleureux de nos tout-petits pour cette nouvelle année." : "Discover the first steps and the warm environment of our little ones for this new school year.",
      date: lang === 'fr' ? "Septembre" : "September",
      icon: Sparkles,
      isHero: true // Définit la grande carte de gauche façon image_a973c2.jpg
    },
    {
      id: 2,
      type: 'image',
      src: ACADEMY_MEDIA.images.journey,
      title: lang === 'fr' ? "La mémorable Journée du 11 Février" : "The Memorable February 11th Youth Day",
      description: lang === 'fr' ? "Nos élèves fièrement rassemblés derrière la grande banderole Be Bright pour célébrer la jeunesse." : "Our students proudly gathered behind the big Be Bright banner to celebrate Youth Day.",
      date: lang === 'fr' ? "11 Février" : "February 11th",
      icon: Calendar,
      isHero: false
    },
    {
      id: 3,
      type: 'image',
      src: ACADEMY_MEDIA.images.classWithStudent,
      title: lang === 'fr' ? "Remise des Packs de Noël & Bulletins" : "Christmas Report Cards & Pack Distribution",
      description: lang === 'fr' ? "Bilan du premier trimestre au sein de notre salle médiathèque, entourés de livres et d'ordinateurs connectés." : "First term review inside our media tech room, surrounded by books and connected computers.",
      date: lang === 'fr' ? "Décembre" : "December",
      icon: Gift,
      isHero: false
    },
    {
      id: 4,
      type: 'image',
      src: ACADEMY_MEDIA.images.music,
      title: lang === 'fr' ? "Atelier & Journée Musicale" : "Music Workshop & Creative Day",
      description: lang === 'fr' ? "Éveil artistique et initiation aux rythmes lors de notre journée spéciale dédiée à la musique." : "Artistic awakening and introduction to rhythms during our special day dedicated to music.",
      date: lang === 'fr' ? "Novembre" : "November",
      icon: Volume2,
      isHero: false
    },
    {
      id: 5,
      type: 'image',
      src: ACADEMY_MEDIA.images.techLearning,
      title: lang === 'fr' ? "Journée Pratique : Atelier Informatique" : "Practical Day: Tech Learning Lab",
      description: lang === 'fr' ? "Immersion technique où nos élèves manipulent et découvrent les bases du numérique et du code." : "Technical immersion where our students handle and discover the basics of digital and coding.",
      date: lang === 'fr' ? "Janvier" : "January",
      icon: Monitor,
      isHero: false
    },
    {
      id: 6,
      type: 'image',
      src: ACADEMY_MEDIA.images.stylish,
      title: lang === 'fr' ? "Atelier Créatif de Couture" : "Creative Fashion & Sewing Workshop",
      description: lang === 'fr' ? "Développement de l'autonomie et de l'art manuel à travers la découpe et la création textile." : "Developing autonomy and manual arts through fabric cutting and textile creation.",
      date: lang === 'fr' ? "Mars" : "March",
      icon: Scissors,
      isHero: false
    },
    {
      id: 7,
      type: 'video',
      src: ACADEMY_MEDIA.videos.activity,
      title: lang === 'fr' ? "Atelier Pratique : Initiation Maçonnerie" : "Practical Workshop: Masonry & Building",
      description: lang === 'fr' ? "Nos élèves en pleine activité sur le terrain pour comprendre l'art de bâtir et de travailler en équipe." : "Our students active in the field to understand the art of building and teamwork.",
      date: lang === 'fr' ? "Avril" : "April",
      icon: HardHat,
      isHero: false
    },
    {
      id: 8,
      type: 'image',
      src: ACADEMY_MEDIA.images.diploma,
      title: lang === 'fr' ? "Fête Nationale du 20 Mai & Célébration de Fin d'Année" : "May 20th National Day & Graduation",
      description: lang === 'fr' ? "Clôture solennelle de l'année scolaire avec la traditionnelle remise des parchemins et diplômes." : "Solemn closing of the school year with the traditional distribution of parchments and diplomas.",
      date: lang === 'fr' ? "Mai / Juin" : "May / June",
      icon: Award,
      isHero: false
    }
  ];

  // Séparation du contenu pour le layout inspiré de GitHub Insights
  const heroPost = memories.find(m => m.isHero);
  const gridPosts = memories.filter(m => !m.isHero);

  return (
    <main className="min-h-screen bg-[#001f3f] text-white py-24 relative overflow-hidden font-sans">
      
      {/* Effets lumineux diffus d'arrière-plan */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#e21e26]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* --- EN-TÊTE ÉDITORIAL --- */}
        <div className="border-b border-white/10 pb-8 mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#e21e26] bg-[#e21e26]/10 px-4 py-1.5 rounded-full inline-block">
              {lang === 'fr' ? `Album Souvenir Vivant ${currentYear}` : `Live Yearbook ${currentYear}`}
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
              {lang === 'fr' ? 'Chroniques & Événements' : 'Stories, Trends & Insights'}
            </h1>
          </div>
          <div className="text-xs font-bold tracking-widest text-slate-400 uppercase bg-slate-950/40 border border-white/5 px-4 py-2 rounded-md">
            Be Bright Academy // {currentYear}
          </div>
        </div>

        {/* --- LAYOUT ASYMÉTRIQUE ÉDITORIAL (Inspiré de image_a973c2.jpg) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* COLONNE GAUCHE : LA CARTE HERO (Prend 5 colonnes sur 12) */}
          {heroPost && (
            <div className="lg:col-span-5 space-y-6 group">
              <div className="relative w-full aspect-[4/3] lg:h-[480px] rounded-3xl overflow-hidden bg-slate-950 border border-white/10 shadow-2xl">
                <video 
                  src={heroPost.src} 
                  className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <span className="absolute top-4 right-4 bg-[#e21e26] text-[10px] font-bold uppercase tracking-widest text-white px-3 py-1.5 rounded-full shadow-md">
                  {heroPost.date}
                </span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <heroPost.icon size={14} className="text-[#e21e26]" />
                  <span>{lang === 'fr' ? 'À la une' : 'Highlight'} // {heroPost.date}</span>
                </div>
                <h2 className="text-3xl font-black text-white tracking-tight leading-tight group-hover:text-red-400 transition-colors duration-300">
                  {heroPost.title}
                </h2>
                <p className="text-slate-300 text-base leading-relaxed">
                  {heroPost.description}
                </p>
              </div>
            </div>
          )}

          {/* COLONNE DROITE : GRILLE CONSTANTE ET ORDONNÉE (Prend 7 colonnes sur 12) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {gridPosts.map((post) => (
              <div key={post.id} className="space-y-4 group flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Conteneur Média Ordonné */}
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-white/10 shadow-xl">
                    {post.type === 'video' ? (
                      <video 
                        src={post.src} 
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                        controls
                        muted
                        loop
                        playsInline
                      />
                    ) : (
                      <Image
                        src={post.src}
                        alt={post.title}
                        fill
                        className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      />
                    )}
                    <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-[9px] font-bold uppercase tracking-widest text-slate-200 border border-white/10 px-2.5 py-1 rounded-full">
                      {post.date}
                    </span>
                  </div>

                  {/* Textes descriptifs calibrés */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      <post.icon size={12} className="text-[#e21e26]" />
                      <span>{post.date}</span>
                    </div>
                    <h3 className="text-lg font-bold tracking-wide text-white group-hover:text-red-400 transition-colors duration-300 leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-slate-300/80 text-sm leading-relaxed line-clamp-3">
                      {post.description}
                    </p>
                  </div>
                </div>

                {/* Séparateur discret de pied de carte */}
                <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-bold tracking-widest uppercase text-slate-500">
                  <span>{lang === 'fr' ? 'Cœur de Souvenir' : 'Memory Core'}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-500 group-hover:bg-[#e21e26] transition-colors" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
};

export default YearbookPage;