"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaPaperPlane } from 'react-icons/fa';
import { IoLogoWhatsapp } from 'react-icons/io';
import MapComponent from '@/components/MapComponent';

const ContactPage = () => {
  const [section, setSection] = useState("maternelle");
  const [type, setType] = useState("standard");

  const sections = ["maternelle", "primaire", "cantine", "transport", "périscolaire", "sport"];
  const types = ["standard", "premium", "bourse"];

  // La couleur de background de votre logo (propagation douce)
  const brandColor = "#e21e26"; 
  const brandLight = "#fef2f2"; // Une variante très claire pour les fonds de bulles

  return (
    <main className="min-h-screen bg-white">
      
      {/* --- HERO AVEC IMAGE (STRICTEMENT COMME L'EXEMPLE) --- */}
      <section className="relative h-[45vh] w-full overflow-hidden">
        <img 
          src="/be-bright/suitespace.jpeg" // Remplacez par le chemin de votre image (laptop/bureau)
          alt="Work with Be Bright"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/5" /> {/* Overlay léger pour le relief */}
      </section>

      <div className="max-w-7xl mx-auto py-20 px-6 md:px-20 lg:px-32">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-16">
          
          {/* --- SIDEBAR INFOS --- */}
          <div className="md:col-span-4 space-y-16">
            <div className="space-y-4">
              <p className="text-[10px] text-black uppercase tracking-[0.4em] text-slate-400">Contacts</p>
              <h3 className="text-xl font-bold lowercase tracking-tight hover:text-[#e21e26] transition-colors cursor-pointer">
                info.b3acdemy@gmail.com
              </h3>
            </div>
            
            <div className="space-y-6">
              <p className="text-[10px] text-black uppercase tracking-[0.4em] text-slate-400">Follow</p>
              <div className="flex gap-8">
                <FaInstagram size={20} className="text-black hover:text-[#e21e26] transition-all duration-500 cursor-pointer" />
                <FaTwitter size={20} className="text-black hover:text-[#e21e26] transition-all duration-500 cursor-pointer" />
                <IoLogoWhatsapp size={22} className="text-black hover:text-[#25D366] transition-all duration-500 cursor-pointer" />
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 font-medium max-w-[260px] italic">
              L'excellence éducative au cœur de Douala. Rejoignez une communauté qui façonne l'avenir dès aujourd'hui.
            </p>
            
            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-300">© Mattered 2022 — Be Bright 2026</p>
          </div>

          {/* --- FORMULAIRE DYNAMIQUE --- */}
          <div className="md:col-span-8 space-y-20">
            <header>
              <p className="text-[10px] text-black uppercase tracking-[0.4em] text-[#e21e26] mb-6">Hire us</p>
              <h1 className="text-5xl md:text-8xl text-black tracking-tighter text-black uppercase leading-[0.8] mb-4">
                A project with <br /> be bright?
              </h1>
            </header>

            <form className="space-y-20">
              
              {/* Bulles de Sélection - Minuscules & Brand Color */}
              <div className="space-y-8">
                <p className="text-[11px] font-bold text-slate-400 tracking-tight">Services</p>
                <div className="flex flex-wrap gap-2">
                  {sections.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSection(s)}
                      className={`px-7 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 border ${
                        section === s 
                        ? "bg-black text-white border-black" 
                        : "bg-[#f8f8f8] text-slate-500 border-transparent hover:border-slate-200"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <p className="text-[11px] font-bold text-slate-400 tracking-tight">Your Budget / Type</p>
                <div className="flex flex-wrap gap-2">
                  {types.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`px-7 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 border ${
                        type === t 
                        ? "bg-black text-white border-black" 
                        : "bg-[#f8f8f8] text-slate-500 border-transparent hover:border-slate-200"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inputs Minimalistes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                <div className="group relative">
                  <p className="text-[11px] font-bold text-slate-400 mb-2">Your Name</p>
                  <input 
                    type="text" 
                    placeholder="Mohammad Reza" 
                    className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg placeholder:text-slate-200" 
                  />
                </div>
                <div className="group relative">
                  <p className="text-[11px] font-bold text-slate-400 mb-2">Your Email</p>
                  <input 
                    type="email" 
                    placeholder="info.b3acdemy@gmail.com" 
                    className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg placeholder:text-slate-200" 
                  />
                </div>
              </div>

              <div className="group relative">
                <p className="text-[11px] font-bold text-slate-400 mb-2">Project Details ( Optional )</p>
                <textarea 
                  rows={1} 
                  placeholder="Tell us about your needs..." 
                  className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg resize-none placeholder:text-slate-200" 
                />
              </div>

              {/* Bouton d'envoi Organique */}
              <div className="flex justify-center md:justify-start">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-32 h-32 bg-black text-white rounded-full font-bold text-[11px] uppercase tracking-widest flex items-center justify-center relative group overflow-hidden transition-colors duration-500 hover:bg-[#e21e26]"
                >
                  <span className="group-hover:opacity-0 transition-opacity duration-300">Send</span>
                  <FaPaperPlane 
                    size={22} 
                    className="absolute translate-y-20 group-hover:translate-y-0 transition-all duration-500" 
                  />
                </motion.button>
              </div>
            </form>
          </div>
        </section>
      </div>  

        {/* --- MAP COMPONENT --- */}
        <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-32 py-20">
            <MapComponent />
        </div>  
    </main>
  );
};

export default ContactPage;