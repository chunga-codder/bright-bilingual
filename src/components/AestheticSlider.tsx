"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, CornerDownLeft } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';

const slides = [
  {
    image: '/be-bright/buildings.jpeg',
    titlePrefix: 'Trouvez',
    titleSuffix: 'l\'école de vos rêves',
    description: 'Créez votre propre parcours d\'excellence artistique. Notre institution vous guide pour concrétiser votre vision et développer votre esthétique unique.',
  },
  {
    image: '/be-bright/mediatech.jpeg',
    titlePrefix: 'Cultivez votre',
    titleSuffix: 'potentiel créatif',
    description: 'Explorez diverses disciplines artistiques sous la tutelle de mentors expérimentés. Apprenez à transformer l\'inspiration en réalisations tangibles.',
  },
  {
    image: '/be-bright/student.jpeg',
    titlePrefix: 'Rejoignez',
    titleSuffix: 'notre communauté',
    description: 'Connectez-vous avec d\'autres esprits créatifs, collaborez sur des projets innovants et participez à un écosystème dynamique qui soutient votre croissance.',
  },
  {
    image: '/be-bright/relaxation.jpeg',
    titlePrefix: 'Détendez-vous',
    titleSuffix: 'dans notre environnement',
    description: 'Profitez d\'un espace de détente et de bien-être conçu pour favoriser la relaxation et l\'inspiration.',
  },
  {
    image: '/be-bright/room.jpeg',
    titlePrefix: 'Vivez',
    titleSuffix: 'dans notre environnement',
    description: 'Découvrez un espace conçu pour inspirer et favoriser votre croissance artistique.',
  },
  {
    image: '/be-bright/toilet.jpeg',
    titlePrefix: 'Profitez',
    titleSuffix: 'de nos installations',
    description: 'Découvrez un espace conçu pour vous offrir une expérience de qualité et un confort optimal.',
  },
  {
    image: '/be-bright/suitespace.jpeg',
    titlePrefix: 'Découvrez',
    titleSuffix: 'notre espace de vie',
    description: 'Profitez d\'un environnement conçu pour vous offrir un confort optimal et une expérience de qualité.',
  }
];

const AestheticSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => {
      resetTimeout();
    };
  }, [currentSlide]);

  const textVariants: Variants = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } },
    exit: { opacity: 0, y: -30, transition: { duration: 0.4 } }
  };

  const imageVariants: Variants = {
    initial: (direction: number) => ({
      opacity: 0,
      scale: 1.08,
      x: direction > 0 ? "100%" : "-100%"
    }),
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { 
        duration: 0.8, 
        ease: [0.4, 0, 0.2, 1] 
      }
    },
    exit: (direction: number) => ({
      opacity: 0,
      scale: 0.95,
      x: direction > 0 ? "-100%" : "100%",
      transition: { duration: 0.6 }
    })
  };

  return (
    <div className="w-full h-[80vh] md:h-[90vh] min-h-[600px] relative bg-slate-950 overflow-hidden font-sans group">
      
      {/* Arrière-plan : Images glissantes animées */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={imageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={slides[currentSlide].image}
              alt={slides[currentSlide].titleSuffix}
              fill
              className="object-cover opacity-50 md:opacity-60"
              priority
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ombre douce cinématique adaptative (Radiale sur Mobile, Linéaire gauche/bas sur Desktop) */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent md:bg-gradient-to-r md:from-slate-950/95 md:via-slate-950/50 md:to-transparent z-10" />

      {/* Couche d'interaction : Contenu textuel */}
      <div className="absolute inset-0 z-20 max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 items-end md:items-center pb-12 md:pb-0">
        
        <div className="space-y-6 md:space-y-8 max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              variants={textVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="text-white space-y-4"
            >
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.1]">
                <span>{slides[currentSlide].titlePrefix}</span>
                <span className="block text-[#e21e26] drop-shadow-[0_4px_12px_rgba(226,30,38,0.3)]"> 
                  {slides[currentSlide].titleSuffix}
                </span>
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed font-light">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Boutons d'action unifiés */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button className="bg-[#e21e26] hover:bg-[#c8161d] text-white px-8 py-3.5 rounded-full text-sm sm:text-base font-bold tracking-wide shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
              Explorer les Programmes <ChevronRight size={18} />
            </button>
            <button className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold border border-white/20 active:scale-95 transition-all">
              Visite Virtuelle
            </button>
          </div>
        </div>
      </div>

      {/* Flèches de navigation (Visibles dès le survol sur PC) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all border border-white/10 hover:bg-[#e21e26] hover:border-[#e21e26] active:scale-90 hidden sm:block"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 bg-white/10 backdrop-blur-md p-3 rounded-full text-white opacity-0 group-hover:opacity-100 transition-all border border-white/10 hover:bg-[#e21e26] hover:border-[#e21e26] active:scale-90 hidden sm:block"
      >
        <ChevronRight size={24} />
      </button>

      {/* Vignettes miniatures et indicateurs (En bas à droite) */}
      <div className="absolute bottom-6 right-6 z-30 hidden md:flex gap-2.5 bg-black/40 backdrop-blur-md p-2 rounded-full border border-white/10">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentSlide ? 1 : -1);
              setCurrentSlide(index);
            }}
            className={`relative w-12 h-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
              currentSlide === index 
                ? 'border-[#e21e26] scale-110 shadow-[0_0_15px_rgba(226,30,38,0.5)]' 
                : 'border-white/40 hover:border-white opacity-60 hover:opacity-100'
            }`}
          >
            <Image
              src={slide.image}
              alt="nav thumbnail"
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Pagination alternative épurée pour Mobile (Dots) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2 md:hidden">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > currentSlide ? 1 : -1);
              setCurrentSlide(idx);
            }}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              currentSlide === idx ? 'w-6 bg-[#e21e26]' : 'w-1.5 bg-white/40'
            }`}
          />
        ))}
      </div>
      
      {/* Badge Contextuel "Campus View" */}
      <div className="absolute top-6 right-6 z-30 flex items-center gap-2 text-white drop-shadow-md bg-white/10 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-200">Campus View</span>
        <CornerDownLeft size={12} className="text-[#e21e26]" />
      </div>

    </div>
  );
};

export default AestheticSlider;