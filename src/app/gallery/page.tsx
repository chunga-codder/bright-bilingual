import React from 'react';
import GalleryHero from '@/components/gallery/GalleryHero';
import BentoGallery from '@/components/gallery/BentoGallery';
import CampusVideoCTA from '@/components/gallery/CampusVideoCTA';

export const metadata = {
  title: "Galerie - Be Bright Bilingual Academy",
  description: "Découvrez en images les infrastructures et la vie scolaire de notre académie bilingue.",
};

const GalleryPage = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Titre et Introduction */}
      <GalleryHero />

      {/* 2. La mosaïque d'images et grilles Bento */}
      <BentoGallery />

      {/* 3. CTA pour visite réelle ou vidéo */}
      <CampusVideoCTA />
    </main>
  );
};

export default GalleryPage;