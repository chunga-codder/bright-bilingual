"use client";

import React from 'react';

const TuitionFees = () => {
  const levels = [
    { name: "Maternelle / Nursery", registration: "50,000 FCFA", tuition: "350,000 FCFA" },
    { name: "Primaire / Primary", registration: "50,000 FCFA", tuition: "450,000 FCFA" },
  ];

  return (
    <section className="py-20 bg-[#f8f6f2]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white rounded-[40px] shadow-xl overflow-hidden border border-slate-100">
          <div className="bg-[#002d5b] p-8 text-white text-center">
            <h2 className="text-2xl font-bold italic">Grille des frais scolaires 2026-2027</h2>
          </div>
          <div className="p-8 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-slate-100">
                  <th className="py-4 font-bold text-[#002d5b]">Niveau Scolaire</th>
                  <th className="py-4 font-bold text-[#002d5b]">Inscription</th>
                  <th className="py-4 font-bold text-[#e21e26]">Scolarité Annuelle</th>
                </tr>
              </thead>
              <tbody>
                {levels.map((level, i) => (
                  <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="py-6 font-semibold text-slate-700">{level.name}</td>
                    <td className="py-6 text-slate-600">{level.registration}</td>
                    <td className="py-6 font-bold text-[#002d5b]">{level.tuition}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TuitionFees;