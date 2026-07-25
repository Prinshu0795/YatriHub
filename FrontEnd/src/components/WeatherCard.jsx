import React from 'react';
import { HiOutlineSun, HiOutlineCloud, HiOutlineAcademicCap } from 'react-icons/hi2';

export const WeatherCard = ({ destinationName, temp = "26°C", condition = "Sunny & Pleasant", humidity = "45%", wind = "12 km/h" }) => {
  return (
    <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 bg-gradient-to-br from-blue-500/10 via-teal-500/5 to-amber-500/10 flex flex-wrap items-center justify-between gap-4">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-500 flex items-center justify-center text-3xl">
          ☀️
        </div>
        <div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Live Weather • {destinationName}</span>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-black text-slate-900 dark:text-white">{temp}</h3>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{condition}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 text-xs text-slate-600 dark:text-slate-300">
        <div>
          <span className="block text-[10px] text-slate-400">HUMIDITY</span>
          <span className="font-bold">{humidity}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">WIND</span>
          <span className="font-bold">{wind}</span>
        </div>
        <div>
          <span className="block text-[10px] text-slate-400">AIR QUALITY</span>
          <span className="font-bold text-emerald-500">Good (AQI 62)</span>
        </div>
      </div>
    </div>
  );
};
