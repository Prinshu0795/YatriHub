import React from 'react';
import { amenitiesData } from '../data/faresData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HiStar, HiOutlineMapPin, HiOutlineCheck } from 'react-icons/hi2';

export const WashroomFinder = () => {
  const washrooms = amenitiesData.washrooms;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Clean Washroom Finder' }]} />

      <div className="space-y-2">
        <span className="text-xs font-extrabold text-teal-500 uppercase tracking-widest">
          Cleanliness Verified Hubs
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Public Washroom Finder
        </h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
          Locate clean, accessible, and hygienic public toilets near temple complexes and markets.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {washrooms.map((w) => (
          <div key={w.id} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-teal-600">📍 {w.city}</span>
                <span className="flex items-center gap-1 bg-amber-500/10 text-amber-600 px-3 py-1 rounded-xl font-extrabold text-xs">
                  <HiStar className="w-4 h-4 fill-amber-400" />
                  <span>{w.hygieneScore} Hygiene</span>
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{w.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <HiOutlineMapPin className="w-4 h-4 text-blue-500" /> {w.distance}
              </p>

              <div className="flex flex-wrap gap-2 pt-2 text-xs text-slate-600 dark:text-slate-300">
                {w.isAccessible && <span className="px-3 py-1 rounded-xl bg-blue-500/10 text-blue-600 font-bold">♿ Accessible</span>}
                {w.babyCare && <span className="px-3 py-1 rounded-xl bg-rose-500/10 text-rose-600 font-bold">🍼 Baby Care</span>}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <span className="text-base font-extrabold text-emerald-600">{w.price}</span>
              <button
                type="button"
                onClick={() => alert(`🧭 Route directions to ${w.name} (${w.city}). Distance: ${w.distance}`)}
                className="px-5 py-2.5 rounded-2xl bg-teal-600 text-white font-extrabold text-xs shadow-md hover:bg-teal-700 transition cursor-pointer active:scale-95"
              >
                Directions 🧭
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
