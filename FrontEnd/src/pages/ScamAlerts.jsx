import React from 'react';
import { scamsData } from '../data/faresData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { HiOutlineExclamationTriangle, HiOutlineShieldCheck, HiOutlineInformationCircle } from 'react-icons/hi2';

export const ScamAlerts = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Scam Alerts' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold text-xs">
          <HiOutlineExclamationTriangle className="w-4 h-4 text-amber-500" /> Tourist Awareness Directory
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Common Tourist Scam Alerts & Advice
        </h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Learn about reported tricks, overcharging traps, fake VIP pass sellers, and how to protect yourself.
        </p>
      </div>

      <div className="space-y-8">
        {scamsData.map((s) => (
          <div key={s.id} className="glass-card rounded-3xl p-6 sm:p-8 border-l-8 border-l-rose-500 border-slate-200/80 dark:border-slate-800 space-y-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 font-extrabold text-xs uppercase">
                🚨 {s.category} • {s.city}
              </span>
              <span className="text-xs font-bold text-rose-500">Severity: {s.severity}</span>
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{s.title}</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{s.description}</p>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2">
              <HiOutlineShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <strong>How to avoid:</strong> {s.prevention}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
