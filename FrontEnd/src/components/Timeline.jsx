import React from 'react';
import { HiOutlineClock } from 'react-icons/hi2';

export const Timeline = ({ items = [] }) => {
  return (
    <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-blue-600 before:via-teal-500 before:to-amber-500">
      {items.map((item, idx) => (
        <div key={idx} className="relative group">
          <span className="absolute -left-6 top-1.5 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white dark:ring-slate-900 group-hover:scale-125 transition-transform" />
          <div className="glass-card p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400">
              <HiOutlineClock className="w-4 h-4" />
              <span>Day {item.day}: {item.title}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {item.plan}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
