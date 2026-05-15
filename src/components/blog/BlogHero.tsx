"use client";

import React from 'react';
import { motion } from 'framer-motion';

const BlogHero = () => {
  return (
    <section className="pt-24 pb-12 px-6 max-w-7xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl"
      >
        <h1 className="text-[#002d5b] text-5xl md:text-7xl font-bold tracking-tight mb-6">
          L'actualité de <br />
          <span className="text-[#e21e26]">Be Bright</span>
        </h1>
        <p className="text-slate-500 text-xl font-medium leading-relaxed">
          Suivez les événements, les projets pédagogiques et les moments forts qui rythment la vie de nos élèves.
        </p>
        <div className="w-20 h-2 bg-[#e21e26] rounded-full mt-8" />
      </motion.div>
    </section>
  );
};

export default BlogHero;