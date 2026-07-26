import React, { useState } from 'react';
import { temples } from '../data/templesData';
import { TempleCard } from '../components/TempleCard';
import { PageHeaderHero } from '../components/PageHeaderHero';

export const TempleGuide = () => {
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = ['All', 'Mathura', 'Vrindavan', 'Varanasi', 'Ayodhya'];

  const filtered = temples.filter(t => selectedCity === 'All' || t.city === selectedCity);

  return (
    <div className="w-full space-y-12 pb-24">
      
      {/* Full-Page Backdrop Hero Header */}
      <PageHeaderHero
        title="Temple Guide & Darshan Timings"
        subtitle="Realtime temple opening hours, dress codes, photography rules, and VIP pass tips."
        category="Sacred Darshan Directory"
        breadcrumbLabel="Temple Guide"
        bgImage="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80"
      />

      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-24 space-y-12">

        {/* City Filter Pills */}
        <div className="flex items-center justify-between gap-4 glass-panel p-4 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
          <span className="text-xs font-black uppercase text-slate-400 shrink-0">Filter By Holy City:</span>
          <div className="flex items-center gap-2.5">
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black transition cursor-pointer ${
                  selectedCity === city
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {filtered.map(t => <TempleCard key={t.id} temple={t} />)}
      </div>

      </div>

    </div>
  );
};
