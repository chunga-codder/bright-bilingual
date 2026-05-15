import React from 'react';
import AdmissionHero from '@/components/admissions/AdmissionHero';
import AdmissionProcess from '@/components/admissions/AdmissionProcess';
import TuitionFees from '@/components/admissions/TuitionFees';
import AdmissionCTA from '@/components/admissions/AdmissionCTA';

/**
 * Page Admissions & Fees
 * Cette page regroupe les informations nécessaires pour l'inscription
 * et la transparence des frais de scolarité.
 */
const AdmissionsPage = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* 1. Introduction et visuel principal */}
      <AdmissionHero />

      {/* 2. Guide étape par étape (Style Bento avec Grilles) */}
      <section className="bg-slate-50/50">
        <AdmissionProcess />
      </section>

      {/* 3. Section des tarifs (Tableau épuré sur fond contrasté) */}
      <TuitionFees />

      {/* 4. Appel à l'action final (Contraste maximal en Rouge) */}
      <AdmissionCTA />
    </main>
  );
};

export default AdmissionsPage;