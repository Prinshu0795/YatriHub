import React, { useState } from 'react';
import { temples } from '../data/templesData';
import { TempleCard } from '../components/TempleCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { TbBuildingChurch } from 'react-icons/tb';

export const TempleGuide = () => {
  const [selectedCity, setSelectedCity] = useState('All');

  const cities = ['All', 'Mathura', 'Vrindavan', 'Varanasi', 'Ayodhya'];

  const filtered = temples.filter(t => selectedCity === 'All' || t.city === selectedCity);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <Breadcrumbs items={[{ label: 'Temple Guide' }]} />

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-extrabold text-amber-500 uppercase tracking-widest flex items-center gap-1">
            <TbBuildingChurch className="w-4 h-4" /> Sacred Darshan Directory
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-1">
            Temple Guide & Darshan Timings
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Realtime temple opening hours, dress codes, photography rules, and VIP pass tips.
          </p>
        </div>

        {/* City Filter Pills */}
        <div className="flex items-center gap-1.5 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto">
          {cities.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                selectedCity === city
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map(t => <TempleCard key={t.id} temple={t} />)}
      </div>

    </div>
  );
};
