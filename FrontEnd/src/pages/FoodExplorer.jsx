import React, { useState } from 'react';
import { restaurants } from '../data/restaurantsData';
import { RestaurantCard } from '../components/RestaurantCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const FoodExplorer = () => {
  const [vegOnly, setVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);

  const filtered = restaurants.filter(r => {
    if (vegOnly && !r.isVeg) return false;
    if (jainOnly && !r.isJain) return false;
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Food Explorer' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">
            Sattvik & Culinary Directory
          </span>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Food & Pure Veg Restaurant Explorer
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Find authentic local street food, sweet shops, and 100% Sattvik or Jain-friendly restaurants.
          </p>
        </div>

        {/* Dietary Toggles */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800">
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="accent-emerald-600 w-4 h-4 rounded"
            />
            🟢 Pure Veg Only
          </label>
          <span className="text-slate-300">|</span>
          <label className="flex items-center gap-2 text-xs font-bold cursor-pointer text-slate-700 dark:text-slate-200">
            <input
              type="checkbox"
              checked={jainOnly}
              onChange={(e) => setJainOnly(e.target.checked)}
              className="accent-teal-600 w-4 h-4 rounded"
            />
            🪷 Jain Friendly
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
      </div>
    </div>
  );
};
