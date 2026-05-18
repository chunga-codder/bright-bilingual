"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Navigation, 
  Settings, 
  Bell, 
  Search, 
  User, 
  Layers,
  Share2,
  Bookmark,
  MapPin
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const MapComponent = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].mapComponent;

  // Configuration des icônes du haut avec les labels internationalisés
  const topIcons = [
    { icon: <Bell size={20} />, label: t.labels.notifications, hover: "hover:bg-[#e21e26]/10 hover:text-[#e21e26]" },
    { icon: <Search size={20} />, label: t.labels.search, hover: "hover:bg-amber-500/10 hover:text-amber-500" },
    { icon: <User size={20} />, label: t.labels.profile, hover: "hover:bg-sky-500/10 hover:text-sky-500" },
  ];

  // Configuration de la sidebar avec les labels internationalisés
  const sidebarItems = [
    { icon: <Navigation size={18} />, label: t.labels.itinerary, active: true },
    { icon: <Layers size={18} />, label: t.labels.layers, hover: "hover:text-emerald-400 hover:bg-emerald-400/10" },
    { icon: <Bookmark size={18} />, label: t.labels.saved, hover: "hover:text-amber-400 hover:bg-amber-400/10" },
    { icon: <Share2 size={18} />, label: t.labels.share, hover: "hover:text-indigo-400 hover:bg-indigo-400/10" },
  ];

  // URL de la carte (Remplace par ton URL d'intégration réelle au besoin)
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3979.7123425574577!2d9.6644444!3d4.0794444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNMKwMDQnMzYuMCJOIDnCsDM5JzUyLjAiRQ!5e0!3m2!1sfr!2scm!4v1715600000000!5m2!1sfr!2scm";

  // Fallback au cas où les étapes de direction ne sont pas encore définies dans le dictionnaire de base
  const directionsSteps = t.directions || [
    "Entrée principale du campus Be Bright",
    "Suivre l'allée centrale vers le bâtiment administratif",
    "Tourner à gauche avant les ateliers artistiques",
    "Le laboratoire de technologie se trouve au premier étage"
  ];

  return (
    <div className="w-full h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden flex flex-col">
      
      {/* HEADER SECTION */}
      <header className="p-6 flex justify-between items-center border-b border-white/5 bg-[#0a0a0a] z-20">
        <div className="flex gap-4 items-center">
          {topIcons.map((item, i) => (
            <div 
              key={i} 
              title={item.label}
              className={`p-2.5 rounded-xl text-white/70 transition-all duration-300 cursor-pointer flex items-center justify-center ${item.hover}`}
            >
              {item.icon}
            </div>
          ))}
        </div>
        
        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="block text-xs font-black uppercase tracking-tighter leading-none text-gray-500">Be</span>
            <span className="block text-lg font-black uppercase tracking-tighter leading-none">Bright</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-[#e21e26] flex items-center justify-center font-bold text-[#e21e26] shadow-[0_0_15px_rgba(226,30,38,0.3)]">
            B
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        
        {/* SIDEBAR GAUCHE */}
        <nav className="w-20 border-r border-white/5 flex flex-col items-center py-8 gap-6 bg-[#0a0a0a] z-20">
          {sidebarItems.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.08 }}
              className={`p-3.5 rounded-xl cursor-pointer transition-all duration-300 ${
                item.active 
                  ? "bg-[#e21e26] text-white shadow-[0_0_20px_rgba(226,30,38,0.45)]" 
                  : `text-white/60 border border-transparent ${item.hover}`
              }`}
              title={item.label}
            >
              {item.icon}
            </motion.div>
          ))}
        </nav>

        {/* PANEL D'INFORMATIONS */}
        <aside className="w-96 border-r border-white/5 flex bg-[#0d0d0d] z-10 flex-col">
          <div className="flex-1 p-8 space-y-10 overflow-y-auto scrollbar-none">
            
            {/* SECTION ITINÉRAIRE */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-1">{t.timeline}</p>
                  <h2 className="text-3xl font-black uppercase tracking-tighter">{t.title}</h2>
                </div>
                <Settings size={16} className="text-white/40 hover:text-white transition-colors cursor-pointer mb-1" />
              </div>

              <div className="h-[2px] w-full bg-white/5 relative mb-8">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  className="absolute h-full bg-[#e21e26] shadow-[0_0_10px_#e21e26]" 
                />
              </div>

              <div className="space-y-6">
                {directionsSteps.map((step, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-4 items-start group"
                  >
                    <span className={`text-[10px] font-black mt-1 ${i === 0 ? "text-[#e21e26]" : "text-white/30"}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium text-white/70 group-hover:text-white transition-colors duration-200">
                      {step}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* CASE GOOGLE MAPS */}
            <section className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e21e26]">{t.interactiveView}</p>
              <div className="h-64 w-full rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl bg-[#111]">
                <iframe
                  src={mapUrl}
                  className="w-full h-full border-none grayscale invert contrast-[1.2] opacity-60 hover:opacity-80 transition-opacity duration-300"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl"></div>
              </div>
            </section>
          </div>
        </aside>

        {/* SECTION GRAPHIQUE SVG (Zone principale à droite) */}
        <div className="flex-1 relative p-12 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#0a0a0a]">
          <svg className="w-full h-full opacity-50" viewBox="0 0 800 600">
            <motion.path
              d="M100,500 L250,450 L300,300 L500,280 L550,150"
              fill="none"
              stroke="#e21e26"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <path d="M50,400 L300,400 M400,100 L400,500 M200,600 L600,200" stroke="#e21e26" strokeWidth="0.5" opacity="0.15" />
          </svg>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.8 }}
            className="absolute top-[22%] left-[65%] flex flex-col items-center"
          >
            <div className="w-9 h-9 bg-[#e21e26] rounded-full flex items-center justify-center shadow-[0_0_25px_rgba(226,30,38,0.8)] animate-pulse">
               <MapPin size={18} color="white" />
            </div>
            <div className="mt-3 bg-black/90 px-3 py-1.5 rounded-lg border border-white/10 text-[10px] uppercase font-black tracking-widest text-[#e21e26] shadow-xl">
              {t.campusName}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default MapComponent;