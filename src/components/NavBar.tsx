"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bars3BottomRightIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries'; // Importation du dictionnaire global centralisé

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLanguage } = useLanguage();

  // Extraction des traductions pour la navbar depuis le dictionnaire global
  const t = dictionaries[lang].navbar;

  const navLinks = [
    { name: t.about, href: '/about' },
    { name: t.services, href: '/services' },
    { name: t.admissions, href: '/admissions-fees' },
    { name: t.blog, href: '/blog' },
    { name: t.gallery, href: '/gallery' },
  ];

  // Gestion du scroll pour changer l'apparence de la navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Bloquer le scroll quand le menu mobile est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <header className={`fixed top-0 z-[100] w-full transition-all duration-500 ${
      scrolled ? 'bg-white/90 backdrop-blur-xl py-3 shadow-sm border-gray-100' : 'bg-[#f8f6f2] py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center group shrink-0">
          <div className="relative h-12 w-auto transition-transform duration-500 group-hover:scale-105">
            <Image 
              src="/be-bright/logo.jpeg" 
              alt="Be Bright Logo" 
              width={50}
              height={50}
              priority 
              className="h-full w-auto object-contain" 
            />
          </div>
        </Link>

        {/* NAV DESKTOP */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[13px] tracking-widest transition-colors duration-300 ${
                    isActive ? 'text-[#e21e26]' : 'text-gray-600 hover:text-black'
                }`}
              >
                {link.name}
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#e21e26] rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ACTIONS & MOBILE TOGGLE */}
        <div className="flex items-center gap-6">
          {/* Sélecteur de langue Global (Desktop) */}
          <button 
            onClick={toggleLanguage}
            className="hidden sm:flex items-center gap-1.5 bg-black/5 hover:bg-black/10 border border-black/5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider transition-all active:scale-95 text-gray-700"
          >
            <Globe size={13} className="text-[#e21e26]" />
            <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          <Link 
            href="/contact" 
            className="hidden sm:block bg-[#e21e26] text-white px-7 py-2.5 rounded-full text-[13px] font-bold tracking-widest hover:bg-black transition-all shadow-lg shadow-red-500/10"
          >
            {t.contact}
          </Link>

          {/* Hamburger Menu Icon */}
          <button onClick={() => setIsOpen(true)} className="group flex items-center gap-2 p-1">
            <span className="hidden md:block text-[10px] text-black uppercase tracking-[0.3em] opacity-40 group-hover:opacity-100 transition-all">{t.menu}</span>
            <Bars3BottomRightIcon className="w-8 h-8 stroke-1.5 text-black group-hover:text-[#e21e26] transition-colors duration-300" />
          </button>
        </div>
      </div>

      {/* OVERLAY MOBILE FULLSCREEN */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[200] bg-white flex flex-col h-screen w-screen overflow-hidden"
          >
            {/* Header Overlay */}
            <div className="flex justify-between items-center p-8 shrink-0">
                <Image 
                  src="/be-bright/logo.jpeg" 
                  alt="Be Bright Logo" 
                  width={40}
                  height={40}
                />
                
                <div className="flex items-center gap-4">
                  {/* Sélecteur de langue Global (Mobile Overlay) */}
                  <button 
                    onClick={toggleLanguage}
                    className="flex items-center gap-1.5 bg-black/5 border border-black/5 px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wider text-gray-700"
                  >
                    <Globe size={13} className="text-[#e21e26]" />
                    <span>{lang === 'fr' ? 'EN' : 'FR'}</span>
                  </button>

                  <button onClick={() => setIsOpen(false)} className="group flex items-center gap-3">
                    <span className="text-black text-[10px] uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-all">{t.close}</span>
                    <div className="p-2 rounded-full border border-gray-100 group-hover:border-[#e21e26] transition-all">
                      <XMarkIcon className="w-6 h-6 text-black group-hover:text-[#e21e26] transition-colors" />
                    </div>
                  </button>
                </div>
            </div>

            {/* Navigation centrale */}
            <div className="flex-1 px-10 flex flex-col justify-center">
              <nav className="flex flex-col gap-8">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div 
                        key={link.href} 
                        initial={{ opacity: 0, y: 20 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: 0.1 + i * 0.05 }}
                    >
                      <Link 
                        href={link.href} 
                        onClick={() => setIsOpen(false)}
                        className={`text-4xl sm:text-6xl uppercase tracking-tighter transition-all flex items-center gap-4
                          ${isActive ? 'text-[#e21e26] translate-x-4' : 'text-black hover:text-[#e21e26] hover:translate-x-4'}`}
                      >
                        {isActive && <span className="w-2 h-2 bg-[#e21e26] rounded-full" />}
                        {link.name}
                      </Link>
                    </motion.div>
                  );
                })}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ delay: 0.4 }}
                    className="pt-8"
                >
                    <Link 
                        href="/contact" 
                        onClick={() => setIsOpen(false)}
                        className="text-2xl font-bold text-gray-400 hover:text-black transition-colors"
                    >
                        {t.touch}
                    </Link>
                </motion.div>
              </nav>
            </div>

            {/* Footer Overlay */}
            <div className="p-10 border-t border-gray-50 flex flex-col md:flex-row justify-between gap-8 bg-gray-50/50">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-widest text-[#e21e26]">{t.location}</p>
                <p className="text-sm font-medium text-gray-600 uppercase">Bonabéri, Douala — Cameroon</p>
              </div>
              <div className="space-y-2 text-left md:text-right">
                <p className="text-[10px] uppercase tracking-widest text-[#e21e26]">{t.hello}</p>
                <p className="text-sm font-medium text-gray-600">info.b3acdemy@gmail.com</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;