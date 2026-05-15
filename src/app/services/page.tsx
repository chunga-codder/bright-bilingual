import React from 'react';
import ServicesHero from '@/components/services/ServicesHero';
import AcademicLevels from '@/components/services/AcademicLevels';
import ExtraCurricular from '@/components/services/ExtraCurricular';
import ServiceFeatures from '@/components/services/ServiceFeatures';

/**
 * Page Services / Offre Éducative
 * Cette page détaille l'approche pédagogique, les cycles d'enseignement
 * ainsi que les services logistiques (cantine, transport).
 */
export const metadata = {
  title: "Nos Services - Be Bright Bilingual Academy",
  description: "Découvrez notre offre éducative bilingue, nos programmes artistiques et nos services de transport et cantine.",
};

const ServicesPage = () => {
  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. Hero : Introduction visuelle avec bordure asymétrique */}
      <ServicesHero />

      {/* 2. Cycles Académiques : Cartes Bento massives avec grilles visibles */}
      <AcademicLevels />

      {/* 3. Activités Périscolaires : Petites cartes Bento épurées */}
      <section className="bg-white">
        <ExtraCurricular />
      </section>

      {/* 4. Logistique & Vie Scolaire : Section contrastée Bleu Nuit avec grille technique */}
      <ServiceFeatures />

      {/* Note : Le Footer sera automatiquement ajouté par le RootLayout */}
    </main>
  );
};

export default ServicesPage;