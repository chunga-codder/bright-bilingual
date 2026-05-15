"use client";

import React from 'react';
import { motion } from 'framer-motion';

const GalleryHero = () => {
  return (
    <section className="pt-20 pb-10 px-6 max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-[#002d5b] mb-6">
          Immersion au cœur de <br />
          <span className="text-[#e21e26]">notre campus</span>
        </h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Découvrez nos infrastructures modernes, nos espaces de jeu et les moments de vie qui font battre le cœur de Be Bright Bilingual Academy.
        </p>
        <div className="w-24 h-1.5 bg-[#e21e26] rounded-full mx-auto mt-8" />
      </motion.div>
    </section>
  );
};

export default GalleryHero;