"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaGlobeAmericas, FaPalette, FaMicrochip } from 'react-icons/fa';

const features = [
  {
    icon: <FaGraduationCap className="text-3xl" />,
    title: "Excellence Académique",
    description: "Un programme rigoureux conçu pour stimuler la pensée critique et la réussite aux examens nationaux et internationaux.",
    color: "bg-blue-50 text-[#002d5b]",
    // On définit des arrondis différents pour créer la forme organique
    radius: "rounded-[60px_20px_60px_20px]" 
  },
  {
    icon: <FaGlobeAmericas className="text-3xl" />,
    title: "Immersion Bilingue",
    description: "Un environnement où le français et l'anglais se côtoient naturellement pour une maîtrise parfaite des deux langues.",
    color: "bg-red-50 text-[#e21e26]",
    radius: "rounded-[20px_60px_20px_60px]"
  },
  {
    icon: <FaPalette className="text-3xl" />,
    title: "Éveil Artistique",
    description: "Nous croyons que l'art est essentiel au développement. Nos ateliers encouragent l'expression et la créativité pure.",
    color: "bg-amber-50 text-amber-600",
    radius: "rounded-[60px_20px_60px_20px]"
  },
  {
    icon: <FaMicrochip className="text-3xl" />,
    title: "Innovation & Tech",
    description: "Intégration des outils numériques dès le plus jeune âge pour préparer nos élèves aux défis technologiques futurs.",
    color: "bg-emerald-50 text-emerald-600",
    radius: "rounded-[20px_60px_20px_60px]"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* En-tête de section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
            Une éducation pensée pour <span className="text-[#e21e26]">l'avenir</span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            À Be Bright, nous ne nous contentons pas d'enseigner. Nous inspirons chaque élève à découvrir son potentiel unique à travers quatre piliers fondamentaux.
          </p>
        </div>

        {/* Grille de cartes avec effet de perspective */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 perspective-1000">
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
              // Utilisation des rayons asymétriques pour la forme "image" demandée
              className={`p-10 ${feature.radius} bg-[#f8f6f2] border border-slate-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_60px_-10px_rgba(0,0,0,0.15)] transition-shadow duration-500 group relative flex flex-col items-center text-center`}
            >
              <div className={`w-20 h-20 rounded-2xl ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-inner`}>
                {feature.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 text-base leading-relaxed">
                {feature.description}
              </p>

              {/* Petit accent décoratif pour souligner la forme courbe */}
              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-transparent to-slate-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-full -z-10" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Ajout de styles personnalisés pour la perspective dans le fichier global ou via un tag style */}
      <style jsx global>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
};

export default Features;