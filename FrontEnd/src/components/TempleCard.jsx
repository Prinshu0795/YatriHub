import React from 'react';
import { HiOutlineClock, HiOutlineShieldCheck, HiOutlineCamera, HiOutlineMapPin, HiStar } from 'react-icons/hi2';

export const TempleCard = ({ temple }) => {
  return (
    <div className="group relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800/80 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col justify-end min-h-[30rem] sm:min-h-[34rem] hover:-translate-y-2">
      
      {/* 100% Full Card Background Image */}
      <img
        src={temple.image}
        alt={temple.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-black/30" />

      {/* Top Badges */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
        <span className="px-4 py-2 rounded-2xl bg-black/60 backdrop-blur text-white text-xs font-bold tracking-wide border border-white/20">
          📍 {temple.city}
        </span>
        <span className="px-4 py-2 rounded-2xl bg-amber-500 text-slate-950 font-black text-xs shadow-lg">
          ⏱️ Wait: {temple.darshanWaitTime}
        </span>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 p-6 sm:p-8 space-y-4">
        
        {/* Title */}
        <h3 className="text-2xl sm:text-3xl font-black text-white group-hover:text-amber-400 transition-colors leading-tight">
          {temple.name}
        </h3>

        {/* Timings Glass Badge */}
        <div className="p-3 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-between text-xs text-white">
          <div className="flex items-center gap-2 font-bold">
            <HiOutlineClock className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Open: {temple.openingTime} - {temple.closingTime}</span>
          </div>
          <span className="font-extrabold text-[10px] uppercase bg-amber-500/30 text-amber-300 px-2.5 py-1 rounded-lg">
            {temple.crowdStatus}
          </span>
        </div>

        {/* Dress Code & Rules */}
        <div className="space-y-1.5 text-xs text-slate-200">
          <p className="flex items-start gap-2">
            <HiOutlineShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong>Dress Code:</strong> {temple.dressCode}</span>
          </p>
          <p className="flex items-start gap-2">
            <HiOutlineCamera className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span><strong>Camera:</strong> {temple.photographyRules}</span>
          </p>
        </div>

        {/* History snippet */}
        <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-normal">
          {temple.history}
        </p>

        {/* Facilities & Action Button */}
        <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-4">
          <span className="text-xs text-slate-300 flex items-center gap-1.5 font-medium">
            <HiOutlineMapPin className="w-4 h-4 text-blue-400 shrink-0" />
            {temple.location}
          </span>
          <button
            type="button"
            onClick={() => alert(`🛕 ${temple.name} (${temple.city})\n- Opening Hours: ${temple.openingTime} to ${temple.closingTime}\n- Live Wait: ${temple.darshanWaitTime}\n- Dress Code: ${temple.dressCode}`)}
            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs transition cursor-pointer active:scale-95 shadow-lg"
          >
            Darshan Info 🛕
          </button>
        </div>

      </div>
    </div>
  );
};
