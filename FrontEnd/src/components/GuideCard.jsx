import React from 'react';
import { HiStar, HiOutlineShieldCheck, HiOutlinePhone, HiOutlineGlobeAlt } from 'react-icons/hi2';

export const GuideCard = ({ guide, onBook }) => {
  return (
    <div className="glass-card rounded-3xl p-5 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between space-y-4 hover:shadow-xl transition">
      <div className="flex items-start gap-4">
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-slate-200">
          <img src={guide.image} alt={guide.name} className="w-full h-full object-cover" />
          {guide.verifiedBadge && (
            <span className="absolute bottom-0 right-0 p-1 bg-blue-600 text-white rounded-tl-lg" title="YatriHub Verified">
              <HiOutlineShieldCheck className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{guide.name}</h3>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
              <HiStar className="w-3.5 h-3.5 fill-amber-400" />
              <span>{guide.rating}</span>
            </div>
          </div>
          <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">📍 {guide.city}</p>
          <p className="text-[11px] text-slate-400 mt-0.5">Exp: {guide.experience}</p>
        </div>
      </div>

      <div className="space-y-2 text-xs">
        <p className="text-slate-600 dark:text-slate-300">
          <strong>Specialization:</strong> {guide.specialization}
        </p>
        <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
          <HiOutlineGlobeAlt className="w-4 h-4 text-teal-500 shrink-0" />
          <span>Languages: {guide.languages.join(', ')}</span>
        </div>
      </div>

      <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
        <div>
          <span className="text-xs text-slate-400">Rate</span>
          <p className="font-bold text-slate-900 dark:text-white text-sm">
            ₹{guide.pricePerHour} <span className="text-xs font-normal text-slate-400">/ hour</span>
          </p>
        </div>
        <button
          onClick={() => onBook(guide)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-semibold text-xs shadow hover:opacity-90 transition"
        >
          Book Guide
        </button>
      </div>
    </div>
  );
};
