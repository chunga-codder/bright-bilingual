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

  // Variantes pour l'apparition globale orchestrée (Stagger)
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemLeftVariants: Variants = {
    hidden: { opacity: 0, x: -40 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  const itemRightVariants: Variants = {
    hidden: { opacity: 0, x: 40 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] } 
    }
  };

  const textVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 }
  };

  const imageVariants: Variants = {
    initial: (direction: number) => ({
      opacity: 0,
      scale: 1.1,
      x: direction > 0 ? 100 : -100
    }),
    animate: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: { 
        duration: 0.6, 
        ease: [0.4, 0, 0.2, 1] 
      }
    },
    exit: (direction: number) => ({
      opacity: 0,
      scale: 0.9,
      x: direction > 0 ? -100 : 100,
      transition: { duration: 0.4 }
    })
  };

  return (
    <div className="bg-[#f8f6f2] py-16 md:py-24 font-sans text-slate-800 overflow-hidden">
      {/* Conteneur global animé */}
      <motion.div 
        className=" max-w-7xl mx-auto px-6 rounded-lg md:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        
        {/* Section Texte (Apparition de la gauche) */}
        <motion.div 
          className="space-y-6 flex flex-col justify-center min-h-[350px]"
          variants={itemLeftVariants}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              variants={textVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                <span className="text-slate-900">{slides[currentSlide].titlePrefix}</span>
                <span className="block text-[#e21e26]"> 
                  {slides[currentSlide].titleSuffix}
                </span>
              </h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl">
                {slides[currentSlide].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-4 pt-4">
            <button className="bg-slate-900 text-white px-8 py-3 rounded-full text-base font-semibold hover:bg-slate-800 transition shadow-lg flex items-center gap-2">
              Explorer les Programmes <ChevronRight size={18} />
            </button>
            <button className="text-slate-900 px-6 py-3 rounded-full text-base font-medium hover:bg-slate-100 transition border border-slate-200">
              Visite Virtuelle
            </button>
          </div>
        </motion.div>

        {/* Section Slider (Apparition de la droite) */}
        <motion.div 
          className="relative group aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-white p-2 border border-slate-200"
          variants={itemRightVariants}
        >
          <div className="relative h-full w-full overflow-hidden rounded-2xl">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={currentSlide}
                custom={direction}
                variants={imageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="absolute inset-0"
              >
                <Image
                  src={slides[currentSlide].image}
                  alt={slides[currentSlide].titleSuffix}
                  fill
                  className="object-cover"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Contrôles du Slider */}
          <button
            onClick={prevSlide}
            className="absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:bg-white active:scale-90"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-white/80 backdrop-blur-sm p-3 rounded-full shadow-md text-slate-900 opacity-0 group-hover:opacity-100 transition-all hover:bg-white active:scale-90"
          >
            <ChevronRight size={24} />
          </button>

          {/* Mini-aperçus */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-1.5 bg-white/80 backdrop-blur-sm p-1.5 rounded-full shadow-lg border border-white/20">
            {slides.map((slide, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                className={`relative w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                  currentSlide === index ? 'border-[#e21e26] scale-110 shadow-sm' : 'border-white hover:border-slate-300 opacity-60 hover:opacity-100'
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
          
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2 text-white drop-shadow-md bg-black/30 px-3 py-1 rounded-full backdrop-blur-md">
            <span className="text-[10px] font-bold uppercase tracking-widest">Campus View</span>
            <CornerDownLeft size={12} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AestheticSlider;