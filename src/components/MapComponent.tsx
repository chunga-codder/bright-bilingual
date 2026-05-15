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

const MapComponent = () => {
  const directions = [
    "Prendre à gauche sur l'Avenue principale",
    "Continuer tout droit après le rond-point",
    "Tourner à droite vers le complexe Be Bright",
    "Arrivée à destination (Be Bright Campus)"
  ];

  const topIcons = [
    { icon: <Bell size={20} />, label: "Notifications" },
    { icon: <Search size={20} />, label: "Recherche" },
    { icon: <User size={20} />, label: "Profil" },
  ];

  const sidebarItems = [
    { icon: <Navigation size={18} />, label: "Itinéraire", active: true },
    { icon: <Layers size={18} />, label: "Calques" },
    { icon: <Bookmark size={18} />, label: "Enregistré" },
    { icon: <Share2 size={18} />, label: "Partager" },
  ];

  // URL mise à jour pour cibler Be Bright à Douala (Embed officiel)
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.646068122379!2d9.636268609987527!3d4.09224799586432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1061135f90a4cfcd%3A0xa13722e83913f575!2sBE%20BRIGHT%20BILINGUAL%20ACADEMY!5e0!3m2!1sen!2scm!4v1778862291474!5m2!1sen!2scm"

  return (
    <div className="w-full h-screen bg-[#0a0a0a] text-white font-sans overflow-hidden flex flex-col">
      
      {/* HEADER SECTION */}
      <header className="p-6 flex justify-between items-center border-b border-white/5 bg-[#0a0a0a] z-20">
        <div className="flex gap-6 items-center opacity-60">
          {topIcons.map((item, i) => (
            <div key={i} className="hover:text-[#e21e26] cursor-pointer transition-colors">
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
        
        {/* SIDEBAR GAUCHE (Positionnée du côté du départ de la chart rouge) */}
        <nav className="w-20 border-r border-white/5 flex flex-col items-center py-8 gap-8 bg-[#0a0a0a] z-20">
          {sidebarItems.map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.1 }}
              className={`p-3 rounded-xl cursor-pointer transition-all ${
                item.active 
                ? "bg-[#e21e26] text-white shadow-[0_0_20px_rgba(226,30,38,0.4)]" 
                : "text-white/30 hover:text-white hover:bg-white/5"
              }`}
            >
              {item.icon}
            </motion.div>
          ))}
        </nav>

        {/* PANEL D'INFORMATIONS (Maintenant à gauche) */}
        <aside className="w-96 border-r border-white/5 flex bg-[#0d0d0d] z-10 flex-col">
          <div className="flex-1 p-8 space-y-10 overflow-y-auto scrollbar-furtive">
            
            {/* SECTION ITINÉRAIRE */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30 mb-1">Timeline</p>
                  <h2 className="text-3xl font-black uppercase tracking-tighter">Itinéraire</h2>
                </div>
                <Settings size={16} className="text-white/20 hover:text-white cursor-pointer mb-1" />
              </div>

              <div className="h-[2px] w-full bg-white/5 relative mb-8">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  className="absolute h-full bg-[#e21e26] shadow-[0_0_10px_#e21e26]" 
                />
              </div>

              <div className="space-y-6">
                {directions.map((step, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15 }}
                    className="flex gap-4 items-start group"
                  >
                    <span className={`text-[10px] font-black ${i === 0 ? "text-[#e21e26]" : "text-white/20"}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sm font-medium text-white/60 group-hover:text-white transition-colors">
                      {step}
                    </p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* CASE GOOGLE MAPS (Cible Be Bright Douala) */}
            <section className="space-y-4">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#e21e26]">Vue Interactive</p>
              <div className="h-64 w-full rounded-2xl border border-white/10 overflow-hidden relative shadow-2xl bg-[#111]">
                <iframe
                  src={mapUrl}
                  className="w-full h-full border-none grayscale invert contrast-[1.1] opacity-70"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-white/10 rounded-2xl"></div>
              </div>
            </section>
          </div>
        </aside>

        {/* SECTION GRAPHIQUE SVG (Zone principale à droite) */}
        <div className="flex-1 relative p-12 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#1a1a1a] to-[#0a0a0a]">
          <svg className="w-full h-full opacity-40" viewBox="0 0 800 600">
            <motion.path
              d="M100,500 L250,450 L300,300 L500,280 L550,150"
              fill="none"
              stroke="#e21e26"
              strokeWidth="3"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
            <path d="M50,400 L300,400 M400,100 L400,500 M200,600 L600,200" stroke="#e21e26" strokeWidth="0.5" opacity="0.2" />
          </svg>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-[30%] left-[40%] flex flex-col items-center"
          >
            <div className="w-8 h-8 bg-[#e21e26] rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(226,30,38,0.6)]">
               <MapPin size={16} color="white" />
            </div>
            <div className="mt-2 bg-black/80 px-3 py-1 rounded border border-white/10 text-[10px] uppercase font-bold tracking-widest text-[#e21e26]">
              Be Bright Campus
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

export default MapComponent;