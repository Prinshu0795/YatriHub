import React, { useState } from 'react';
import { hotels } from '../data/hotelsData';
import { HotelCard } from '../components/HotelCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const HotelExplorer = () => {
  const [maxPrice, setMaxPrice] = useState(5000);

  const filtered = hotels.filter(h => h.pricePerNight <= maxPrice);

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Hotel Explorer' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Verified Stays & Resorts
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
            Hotel & Dharamshala Explorer
          </h1>
          <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Stay close to major temples, railway stations, and ghats with verified amenities.
          </p>
        </div>

        {/* Price Slider */}
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-2 w-full sm:w-72 shadow-sm">
          <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
            <span>Max Price / Night</span>
            <span className="text-blue-600">₹{maxPrice}</span>
          </div>
          <input
            type="range"
            min="1000"
            max="6000"
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {filtered.map(h => <HotelCard key={h.id} hotel={h} />)}
      </div>
    </div>
  );
};
