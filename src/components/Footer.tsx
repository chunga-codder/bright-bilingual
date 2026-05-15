"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
// Importation depuis react-icons (Font Awesome)
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
// Conservation de lucide pour les icônes utilitaires (Mail, Phone, etc.)
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#f8f6f2] pt-16 pb-8 font-sans text-slate-700">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Colonne 1: Logo & Social */}
          <div className="space-y-6">
            <Image 
              src="/be-bright/logo.jpeg" 
              alt="Be Bright Logo" 
              width={160} 
              height={50} 
              className="object-contain"
              priority
            />
            <p className="text-sm leading-relaxed text-slate-600">
              L'excellence éducative au cœur de la créativité. Nous formons les leaders de demain dans un environnement bilingue et innovant.
            </p>
            
            {/* Social Icons avec React Icons */}
            <div className="flex gap-4">
              <Link 
                href="#" 
                aria-label="Facebook"
                className="p-3 bg-white rounded-full shadow-sm text-slate-500 hover:text-[#e21e26] transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                <FaFacebookF size={16} />
              </Link>
              <Link 
                href="#" 
                aria-label="Instagram"
                className="p-3 bg-white rounded-full shadow-sm text-slate-500 hover:text-[#e21e26] transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                <FaInstagram size={16} />
              </Link>
              <Link 
                href="#" 
                aria-label="Twitter"
                className="p-3 bg-white rounded-full shadow-sm text-slate-500 hover:text-[#e21e26] transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                <FaTwitter size={16} />
              </Link>
              <Link 
                href="#" 
                aria-label="LinkedIn"
                className="p-3 bg-white rounded-full shadow-sm text-slate-500 hover:text-[#e21e26] transition-all hover:-translate-y-1 flex items-center justify-center"
              >
                <FaLinkedinIn size={16} />
              </Link>
            </div>
          </div>

          {/* Colonne 2: Navigation */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">Navigation</h4>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="/about" className="hover:text-[#e21e26] transition-colors">À propos de nous</Link></li>
              <li><Link href="/team" className="hover:text-[#e21e26] transition-colors">Notre Équipe</Link></li>
              <li><Link href="/admissions-fees" className="hover:text-[#e21e26] transition-colors">Admissions & Frais</Link></li>
              <li><Link href="/yearbook" className="hover:text-[#e21e26] transition-colors">Yearbook</Link></li>
              <li><Link href="/links" className="hover:text-[#e21e26] transition-colors">Ressources utiles</Link></li>
            </ul>
          </div>

          {/* Colonne 3: Programmes */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">Programmes</h4>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">Cycle Primaire</Link></li>
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">Cycle Secondaire</Link></li>
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">Arts & Design</Link></li>
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">Immersion Bilingue</Link></li>
            </ul>
          </div>

          {/* Colonne 4: Contact */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">Contact</h4>
            <ul className="space-y-4 text-[15px]">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#e21e26] shrink-0" />
                <span className="leading-tight">Douala, Cameroun <br /> Quartier Bonapriso</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#e21e26] shrink-0" />
                <span>+237 699 200 718</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#e21e26] shrink-0" />
                <span>+237 675 386 758</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#e21e26] shrink-0" />
                <span className="break-all">contact@bebright.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Barre de pied */}
        <div className="border-t border-slate-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          <p>© {currentYear} Be Bright Bilingual Academy.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-900 transition-colors">Mentions Légales</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;