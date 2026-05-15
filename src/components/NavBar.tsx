import React from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Importation nécessaire pour le logo
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-[#f8f6f2] border-b border-gray-100 font-sans sticky top-0 z-50">
      {/* Logo Section */}
      <Link href="/" className="flex items-center transition-opacity hover:opacity-90">
        <Image 
          src="/be-bright/logo.jpeg" // Assure-toi que le fichier est bien à la racine du dossier public
          alt="Be Bright Logo"
          width={50}      // Ajuste la largeur selon tes préférences
          height={50}      // Ajuste la hauteur pour garder le ratio
          className="object-contain"
          priority         // Charge le logo immédiatement (LCP)
        />
      </Link>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        
        <Link href="/about" className="text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
          About Us
        </Link>

        <Link href="/services" className="text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
          Services
        </Link>

        <Link href="/admissions-fees" className="text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
          Admissions Fees
        </Link>

        <Link href="/blog" className="text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
          Blog
        </Link>

        <Link href="/gallery" className="text-[15px] text-gray-600 hover:text-gray-900 transition-colors">
          Gallery
        </Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
        <Link 
          href="/contact" 
          className="bg-[#e21e26] text-white px-6 py-2.5 rounded-full text-[15px] font-medium hover:bg-red-700 transition-all shadow-sm"
        >
          Contact US
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;