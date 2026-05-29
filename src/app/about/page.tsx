import React from 'react';
import AboutHero from '@/components/about/AboutHero';
import AboutStats from '@/components/about/AboutStat';
import AboutMission from '@/components/about/AboutMission';
import AboutPresentation from '@/components/about/AboutPresentation';

const Page = () => {
  return (
    <main className="min-h-screen">
      <AboutHero />
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AboutStats />
      </div>
      <AboutMission />
      <AboutPresentation />
    </main>
  );
};

export default Page;