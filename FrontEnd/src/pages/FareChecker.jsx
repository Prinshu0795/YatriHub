import React, { useState } from 'react';
import { faresMatrix } from '../data/faresData';
import { FareCard } from '../components/FareCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HiOutlineCalculator, HiOutlineShieldCheck, HiOutlineSparkles } from 'react-icons/hi2';

export const FareChecker = () => {
  const [fromLoc, setFromLoc] = useState('Mathura Junction Railway Station');
  const [toLoc, setToLoc] = useState('Shri Krishna Janmabhoomi');

  const fareResult = faresMatrix.find(
    f => f.from.toLowerCase().includes(fromLoc.toLowerCase().split(' ')[0]) || f.to.toLowerCase().includes(toLoc.toLowerCase().split(' ')[0])
  ) || faresMatrix[0];

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      
      <Breadcrumbs items={[{ label: 'Fare Checker' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs">
          <HiOutlineShieldCheck className="w-4 h-4 text-emerald-500" /> Government & Verified Standard Rates
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Fair Fare Checker & Rate Matrix
        </h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Check official auto, e-rickshaw, cab, and bus fares between railway stations, bus stands, and temples.
        </p>
      </div>

      {/* Input Form Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Pickup Location (From)</label>
            <input
              type="text"
              value={fromLoc}
              onChange={(e) => setFromLoc(e.target.value)}
              placeholder="e.g. Station, Bus Stand..."
              className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Drop Location (To)</label>
            <input
              type="text"
              value={toLoc}
              onChange={(e) => setToLoc(e.target.value)}
              placeholder="e.g. Temple, Ghat, Hotel..."
              className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Popular Preset Quick Chips */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Popular Routes</span>
          <div className="flex flex-wrap gap-2">
            {faresMatrix.map((item, idx) => (
              <button
                key={idx}
                onClick={() => { setFromLoc(item.from); setToLoc(item.to); }}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-emerald-500 hover:text-emerald-600 transition"
              >
                📍 {item.from.split(' ')[0]} ➔ {item.to.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Fare Card Output */}
      {fareResult && <FareCard fare={fareResult} />}

    </div>
  );
};
