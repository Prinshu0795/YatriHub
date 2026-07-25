import React from 'react';
import { amenitiesData } from '../data/faresData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MapCard } from '../components/MapCard';
import { HiOutlineMapPin } from 'react-icons/hi2';

export const ParkingFinder = () => {
  const parkings = amenitiesData.parkings;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Parking Finder' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Live Slot Availability
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Parking Slot Finder
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Locate multi-level car and bike parking lots near temples with live slot counts.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {parkings.map((p) => (
          <div key={p.id} className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600">📍 {p.city}</span>
                <span className="px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 font-extrabold text-xs">
                  {p.availableSlots} / {p.totalSlots} Slots Free
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2">{p.name}</h3>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <HiOutlineMapPin className="w-4 h-4 text-blue-500" /> {p.distance}
              </p>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.facilities.map((f, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] text-slate-600 dark:text-slate-300">
                    ✓ {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400">Hourly Fare</span>
                <p className="text-base font-bold text-slate-900 dark:text-white">₹{p.pricePerHour} <span className="text-xs font-normal text-slate-400">/ hr</span></p>
              </div>
              <button className="px-4 py-2 rounded-xl bg-blue-600 text-white font-semibold text-xs shadow">
                Navigate Map 🗺️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
