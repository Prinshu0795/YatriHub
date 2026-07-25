import React from 'react';
import { HiOutlineClock, HiOutlineShieldCheck, HiOutlineCamera, HiOutlineMapPin, HiStar } from 'react-icons/hi2';

export const TempleCard = ({ temple }) => {
  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1">
      
      {/* Equal Ratio Image Container */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
        <img
          src={temple.image}
          alt={temple.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
        
        <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-2xl bg-black/60 backdrop-blur text-white text-xs font-bold border border-white/20">
          📍 {temple.city}
        </span>
        
        <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xs shadow-lg">
          ⏱️ Wait: {temple.darshanWaitTime}
        </span>
        
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-black leading-tight">{temple.name}</h3>
        </div>
      </div>

      {/* Uniform Content Body Padding */}
      <div className="p-6 space-y-4 flex-1">
        {/* Timings */}
        <div className="p-3.5 rounded-2xl bg-amber-500/10 dark:bg-amber-500/20 border border-amber-500/20 flex items-center justify-between text-xs text-amber-800 dark:text-amber-300">
          <div className="flex items-center gap-2 font-bold">
            <HiOutlineClock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Open: {temple.openingTime} - {temple.closingTime}</span>
          </div>
          <span className="font-extrabold text-[10px] uppercase bg-amber-500/20 px-2.5 py-1 rounded-lg">
            {temple.crowdStatus}
          </span>
        </div>

        {/* Dress Code & Camera rules */}
        <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
          <p className="flex items-start gap-2">
            <HiOutlineShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span><strong>Dress Code:</strong> {temple.dressCode}</span>
          </p>
          <p className="flex items-start gap-2">
            <HiOutlineCamera className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <span><strong>Camera:</strong> {temple.photographyRules}</span>
          </p>
        </div>

        {/* History snippet */}
        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
          {temple.history}
        </p>

        {/* Facilities Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {temple.facilities.map((fac, i) => (
            <span key={i} className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              ✓ {fac}
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 py-4 border-t border-slate-200/60 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex items-center justify-between text-xs font-semibold">
        <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <HiOutlineMapPin className="w-4 h-4 text-blue-500" />
          {temple.location}
        </span>
      </div>
    </div>
  );
};
