import React, { useState } from 'react';
import { hotels } from '../data/hotelsData';
import { HotelCard } from '../components/HotelCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const HotelExplorer = () => {
  const [maxPrice, setMaxPrice] = useState(5000);

  const filtered = hotels.filter(h => h.pricePerNight <= maxPrice);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Hotel Explorer' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Verified Stays & Resorts
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Hotel & Dharamshala Explorer
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Stay close to major temples, railway stations, and ghats with verified amenities.
          </p>
        </div>

        {/* Price Slider */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-1 w-full sm:w-64">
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filtered.map(h => <HotelCard key={h.id} hotel={h} />)}
      </div>
    </div>
  );
};
