import React from 'react';
import { amenitiesData } from '../data/faresData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MapCard } from '../components/MapCard';
import { HiOutlineMapPin } from 'react-icons/hi2';

export const ParkingFinder = () => {
  const parkings = amenitiesData.parkings;

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Parking Finder' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Live Slot Availability
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
            Parking Slot Finder
          </h1>
          <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Locate multi-level car and bike parking lots near temples with live slot counts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {parkings.map((p) => (
          <div key={p.id} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600">📍 {p.city}</span>
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 font-extrabold text-xs">
                  {p.availableSlots} / {p.totalSlots} Slots Free
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{p.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1">
                <HiOutlineMapPin className="w-4 h-4 text-blue-500" /> {p.distance}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {p.facilities.map((f, i) => (
                  <span key={i} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Hourly Fare</span>
                <p className="text-lg font-black text-slate-900 dark:text-white">₹{p.pricePerHour} <span className="text-xs font-normal text-slate-400">/ hr</span></p>
              </div>
              <button
                type="button"
                onClick={() => alert(`🗺️ Opening live navigation for ${p.name} (${p.city}).\nAvailable slots: ${p.availableSlots}/${p.totalSlots}`)}
                className="px-5 py-2.5 rounded-2xl bg-blue-600 text-white font-extrabold text-xs shadow-md hover:bg-blue-700 transition cursor-pointer active:scale-95"
              >
                Navigate Map 🗺️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
