import React from 'react';
import { amenitiesData } from '../data/faresData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HiStar, HiOutlineMapPin, HiOutlineCheck } from 'react-icons/hi2';

export const WashroomFinder = () => {
  const washrooms = amenitiesData.washrooms;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Clean Washroom Finder' }]} />

      <div>
        <span className="text-xs font-extrabold text-teal-500 uppercase tracking-widest">
          Cleanliness Verified Hubs
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          Public Washroom Finder
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Locate clean, accessible, and hygienic public toilets near temple complexes and markets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {washrooms.map((w) => (
          <div key={w.id} className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-600">📍 {w.city}</span>
                <span className="flex items-center gap-1 bg-amber-500/10 text-amber-600 px-2 py-0.5 rounded-lg font-bold text-xs">
                  <HiStar className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{w.hygieneScore} Hygiene</span>
                </span>
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white mt-2">{w.name}</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <HiOutlineMapPin className="w-4 h-4 text-blue-500" /> {w.distance}
              </p>

              <div className="flex flex-wrap gap-2 mt-4 text-xs text-slate-600 dark:text-slate-300">
                {w.isAccessible && <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 font-medium">♿ Accessible</span>}
                {w.babyCare && <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 font-medium">🍼 Baby Care</span>}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-600">{w.price}</span>
              <button className="px-4 py-2 rounded-xl bg-teal-600 text-white font-semibold text-xs shadow">
                Directions 🧭
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
