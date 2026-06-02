"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaTwitter, FaPaperPlane, FaFacebook } from 'react-icons/fa';
import { IoLogoWhatsapp } from 'react-icons/io';
import MapComponent from '@/components/MapComponent';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';
import { ACADEMY_MEDIA } from '@/config/media';

const ContactPage = () => {
  const { lang } = useLanguage();
  const t = dictionaries[lang].contactPage;

  // Clés techniques pour les sélections dynamiques
  const sections = ["maternelle", "primaire", "cantine", "transport", "périscolaire", "sport"];
  const types = ["standard", "premium", "bourse"];

  const [section, setSection] = useState("maternelle");
  const [type, setType] = useState("standard");
  
  // Nouveaux états pour les champs du formulaire
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  // Fonction de gestion de l'envoi vers WhatsApp
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const phoneNumber = "237675386758";
    
    // Construction du message textuel
    const message = `*Nouvelle inscription / Contact - Be Bright*\n\n` +
                    `*Nom:* ${name || "Non renseigné"}\n` +
                    `*Email:* ${email || "Non renseigné"}\n` +
                    `*Section choisie:* ${section.toUpperCase()}\n` +
                    `*Type d'offre:* ${type.toUpperCase()}\n` +
                    `*Détails:* ${details || "Aucun détail supplémentaire"}`;

    // Encodage du message pour l'URL
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Ouverture de WhatsApp dans un nouvel onglet
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="min-h-screen bg-white">
      
      {/* --- HERO AVEC IMAGE --- */}
      <section className="relative h-[45vh] w-full overflow-hidden">
        <img 
          src={ACADEMY_MEDIA.images.playground3} 
          alt="Work with Be Bright"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/5" />
      </section>

      <div className="max-w-7xl mx-auto py-20 px-6 md:px-20 lg:px-32">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-16">
          
          {/* --- SIDEBAR INFOS --- */}
          <div className="md:col-span-4 space-y-16">
            <div className="space-y-4">
              <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400">{t.sidebar.contactsLabel}</p>
              <h3 className="text-xl font-bold lowercase tracking-tight hover:text-[#e21e26] transition-colors cursor-pointer">
                info.b3acdemy@gmail.com
              </h3>
            </div>
            
            <div className="space-y-6">
              <p className="text-[10px] uppercase tracking-[0.4em] text-slate-400">{t.sidebar.followLabel}</p>
              <div className="flex gap-8 items-center">
  {/* Lien Facebook */}
  <a 
    href="https://www.facebook.com/share/1PSG8GZrWd/" 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label="Facebook"
  >
    <FaFacebook 
      size={20} 
      className="text-neutral-800 hover:text-[#e21e26] transition-colors duration-500 ease-out cursor-pointer" 
    />
  </a>

  {/* Lien WhatsApp */}
  <a 
    href="https://wa.me/237675386758" 
    target="_blank" 
    rel="noopener noreferrer"
    aria-label="WhatsApp"
  >
    <IoLogoWhatsapp 
      size={22} 
      className="text-neutral-800 hover:text-[#25D366] transition-colors duration-500 ease-out cursor-pointer" 
    />
  </a>
</div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 font-medium max-w-[260px] italic">
              {t.sidebar.tagline}
            </p>
            
            <p className="text-[9px] font-bold uppercase tracking-widest text-slate-300">© Mattered 2022 — Be Bright 2026</p>
          </div>

          {/* --- FORMULAIRE DYNAMIQUE --- */}
          <div className="md:col-span-8 space-y-20">
            <header>
              <p className="text-[10px] uppercase tracking-[0.4em] text-[#e21e26] mb-6">{t.form.badge}</p>
              <h1 className="text-5xl md:text-8xl text-black tracking-tighter uppercase leading-[0.8] mb-4">
                {t.form.headingPrefix} <br /> {t.form.headingSuffix}
              </h1>
            </header>

            <form onSubmit={handleSubmit} className="space-y-20">
              
              {/* Bulles de Sélection avec propagation douce de la Brand Color */}
              <div className="space-y-8">
                <p className="text-[11px] font-bold text-slate-400 tracking-tight">{t.form.servicesTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {sections.map((s, index) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSection(s)}
                      className={`px-7 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 border ${
                        section === s 
                          ? "bg-[#fef2f2] text-[#e21e26] border-[#e21e26] shadow-sm" 
                          : "bg-[#f8f8f8] text-slate-500 border-transparent hover:border-slate-200"
                      }`}
                    >
                      {t.form.services[index]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-8">
                <p className="text-[11px] font-bold text-slate-400 tracking-tight">{t.form.budgetTitle}</p>
                <div className="flex flex-wrap gap-2">
                  {types.map((typeKey, index) => (
                    <button
                      key={typeKey}
                      type="button"
                      onClick={() => setType(typeKey)}
                      className={`px-7 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 border ${
                        type === typeKey 
                          ? "bg-[#fef2f2] text-[#e21e26] border-[#e21e26] shadow-sm" 
                          : "bg-[#f8f8f8] text-slate-500 border-transparent hover:border-slate-200"
                      }`}
                    >
                      {t.form.budgets[index]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inputs Minimalistes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                <div className="group relative">
                  <p className="text-[11px] font-bold text-slate-400 mb-2">{t.form.nameLabel}</p>
                  <input 
                    type="text" 
                    placeholder="Mohammad Reza" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg placeholder:text-black" 
                  />
                </div>
                <div className="group relative">
                  <p className="text-[11px] font-bold text-slate-400 mb-2">{t.form.emailLabel}</p>
                  <input 
                    type="email" 
                    placeholder="info.b3acdemy@gmail.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg placeholder:text-black" 
                  />
                </div>
              </div>

              <div className="group relative">
                <p className="text-[11px] font-bold text-slate-400 mb-2">{t.form.detailsLabel}</p>
                <textarea 
                  rows={1} 
                  placeholder={t.form.detailsPlaceholder} 
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-transparent border-b border-slate-200 py-4 outline-none focus:border-black transition-colors font-medium text-lg resize-none placeholder:text-black" 
                />
              </div>

              {/* Bouton d'envoi Organique */}
              <div className="flex justify-center md:justify-start">
                <motion.button 
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-32 h-32 bg-black text-white rounded-full font-bold text-[11px] uppercase tracking-widest flex items-center justify-center relative group overflow-hidden transition-colors duration-500 hover:bg-[#e21e26]"
                >
                  <span className="group-hover:opacity-0 transition-opacity duration-300">{t.form.submitButton}</span>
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