import React from 'react';
import { HiOutlineCalculator, HiOutlineShieldCheck, HiOutlineInformationCircle } from 'react-icons/hi2';

export const FareCard = ({ fare }) => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6 sm:space-y-8">
      
      {/* Route Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200/60 dark:border-slate-800">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">Verified Route Matrix</span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            {fare.from} ➔ {fare.to}
          </h3>
        </div>
        <div className="flex items-center gap-3 text-xs bg-slate-100 dark:bg-slate-800 px-4 py-2.5 rounded-2xl">
          <span>📏 <strong>{fare.distanceKm} km</strong></span>
          <span>•</span>
          <span>⏱️ <strong>~{fare.estimatedMinutes} mins</strong></span>
        </div>
      </div>

      {/* Modes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {fare.modes.map((mode, idx) => (
          <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3 shadow-sm">
            <div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">{mode.mode}</span>
              
              {/* Fare Meter Bar */}
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                  ₹{mode.avgPrice}
                </span>
                <span className="text-xs text-slate-400">
                  (₹{mode.minPrice} - ₹{mode.maxPrice})
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
              <HiOutlineInformationCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <span>{mode.advice}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Fair Price Indicator Badge */}
      <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-700 dark:text-emerald-300">
        <div className="flex items-center gap-2">
          <HiOutlineShieldCheck className="w-5 h-5 text-emerald-500" />
          <span className="font-semibold">YatriHub Fair-Price Standard Applied</span>
        </div>
        <span className="text-[11px] bg-emerald-500/20 px-2.5 py-1 rounded-lg font-bold">
          Zero Surge Price
        </span>
      </div>

    </div>
  );
};
