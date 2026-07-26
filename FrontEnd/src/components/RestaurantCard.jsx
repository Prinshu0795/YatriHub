import React from 'react';
import { HiStar, HiOutlineMapPin } from 'react-icons/hi2';

export const RestaurantCard = ({ restaurant }) => {
  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-xl transition-all duration-300 flex flex-col">
      <div className="relative h-64 sm:h-72 lg:h-80 w-full bg-slate-200 shrink-0">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          {restaurant.isVeg && (
            <span className="px-2.5 py-1 rounded-xl bg-emerald-600 text-white font-bold text-[10px] uppercase shadow">
              🟢 Pure Veg
            </span>
          )}
          {restaurant.isJain && (
            <span className="px-2.5 py-1 rounded-xl bg-teal-600 text-white font-bold text-[10px] uppercase shadow">
              🪷 Jain Friendly
            </span>
          )}
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">{restaurant.name}</h3>
            <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-lg font-bold text-xs">
              <HiStar className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{restaurant.rating}</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {restaurant.cuisine}
          </p>

          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-2">
            <HiOutlineMapPin className="w-4 h-4 text-blue-500 shrink-0" />
            {restaurant.distance}
          </p>

          {/* Popular Dishes */}
          <div className="mt-3">
            <span className="text-[11px] font-semibold text-slate-400">Must Try:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {restaurant.popularDishes.map((dish, i) => (
                <span key={i} className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-medium">
                  {dish}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            ₹{restaurant.priceForTwo} <span className="text-slate-400 font-normal">for two</span>
          </span>
          <button
            type="button"
            onClick={() => alert(`🍽️ ${restaurant.name} Special Menu:\n- Must Try: ${restaurant.popularDishes.join(', ')}\n- Cuisine: ${restaurant.cuisine}\n- Price: ₹${restaurant.priceForTwo} for two`)}
            className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-700 dark:text-slate-200 text-xs font-semibold transition cursor-pointer active:scale-95"
          >
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
};
