"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { dictionaries } from '@/context/dictionaries';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { lang } = useLanguage();
  const t = dictionaries[lang].footer;

  const socialLinks = [
    { 
      href: "#", 
      label: "Facebook", 
      icon: <FaFacebookF size={16} />, 
      hoverClasses: "hover:bg-[#1877F2] hover:text-white" 
    },
    { 
      href: "#", 
      label: "Instagram", 
      icon: <FaInstagram size={16} />, 
      hoverClasses: "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white" 
    },
    { 
      href: "#", 
      label: "Twitter", 
      icon: <FaTwitter size={16} />, 
      hoverClasses: "hover:bg-[#1DA1F2] hover:text-white" 
    },
    { 
      href: "#", 
      label: "LinkedIn", 
      icon: <FaLinkedinIn size={16} />, 
      hoverClasses: "hover:bg-[#0077B5] hover:text-white" 
    },
  ];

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
              {t.description}
            </p>
            
            {/* Social Icons avec propagation douce de la couleur d'origine de la marque */}
            <div className="flex gap-4">
              {socialLinks.map((social, idx) => (
                <Link 
                  key={idx}
                  href={social.href} 
                  aria-label={social.label}
                  className={`p-3 bg-white rounded-full shadow-md text-slate-700 transition-all duration-300 hover:-translate-y-1 flex items-center justify-center border border-slate-100 ${social.hoverClasses}`}
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </div>

          {/* Colonne 2: Navigation */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">{t.titles.navigation}</h4>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="/about" className="hover:text-[#e21e26] transition-colors">{t.links.about}</Link></li>
              <li><Link href="/team" className="hover:text-[#e21e26] transition-colors">{t.links.team}</Link></li>
              <li><Link href="/admissions-fees" className="hover:text-[#e21e26] transition-colors">{t.links.admissions}</Link></li>
              <li><Link href="/yearbook" className="hover:text-[#e21e26] transition-colors">{t.links.yearbook}</Link></li>
              <li><Link href="/links" className="hover:text-[#e21e26] transition-colors">{t.links.resources}</Link></li>
            </ul>
          </div>

          {/* Colonne 3: Programmes */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">{t.titles.programs}</h4>
            <ul className="space-y-4 text-[15px]">
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">{t.links.primary}</Link></li>
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">{t.links.arts}</Link></li>
              <li><Link href="#" className="hover:text-[#e21e26] transition-colors">{t.links.bilingual}</Link></li>
            </ul>
          </div>

          {/* Colonne 4: Contact */}
          <div>
            <h4 className="text-[#002d5b] font-bold text-lg mb-6 tracking-tight">{t.titles.contact}</h4>
            <ul className="space-y-4 text-[15px]">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-[#e21e26] shrink-0 mt-0.5" />
                <span className="leading-tight" dangerouslySetInnerHTML={{ __html: t.address }} />
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#e21e26] shrink-0" />
                <span>+237 675 386 758</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#e21e26] shrink-0" />
                <span>+237 699 598 446</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#e21e26] shrink-0" />
                <span className="break-all">info.b3acdemy@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Barre de pied */}
        <div className="border-t border-slate-200 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em]">
          <p>© {currentYear} Mankis llc.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-900 transition-colors">{t.links.legal}</Link>
            <Link href="#" className="hover:text-slate-900 transition-colors">{t.links.privacy}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;