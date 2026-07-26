import React, { useState } from 'react';
import { restaurants } from '../data/restaurantsData';
import { RestaurantCard } from '../components/RestaurantCard';
import { PageHeaderHero } from '../components/PageHeaderHero';

export const FoodExplorer = () => {
  const [vegOnly, setVegOnly] = useState(false);
  const [jainOnly, setJainOnly] = useState(false);

  const filtered = restaurants.filter(r => {
    if (vegOnly && !r.isVeg) return false;
    if (jainOnly && !r.isJain) return false;
    return true;
  });

  return (
    <div className="w-full space-y-12 pb-24">
      <PageHeaderHero
        title="Food & Pure Veg Restaurant Explorer"
        subtitle="Find authentic local street food, sweet shops, and 100% Sattvik or Jain-friendly restaurants."
        category="Sattvik & Culinary Directory"
        breadcrumbLabel="Food Explorer"
        bgImage="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=2000&q=80"
      />

      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-24 space-y-12">
        {/* Dietary Toggles */}
        <div className="flex items-center justify-between gap-4 glass-panel p-4 rounded-3xl border border-slate-200 dark:border-slate-800">
          <span className="text-xs font-black uppercase text-slate-400">Dietary Preferences:</span>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={vegOnly}
                onChange={(e) => setVegOnly(e.target.checked)}
                className="accent-emerald-600 w-4 h-4 rounded cursor-pointer"
              />
              🟢 Pure Veg Only
            </label>
            <label className="flex items-center gap-2 text-xs sm:text-sm font-bold cursor-pointer text-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={jainOnly}
                onChange={(e) => setJainOnly(e.target.checked)}
                className="accent-teal-600 w-4 h-4 rounded cursor-pointer"
              />
              🪷 Jain Friendly
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {filtered.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
        </div>
      </div>
    </div>
  );
};
