import React, { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

export const FAQ = ({ items = [] }) => {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => setOpenIdx(openIdx === idx ? null : idx);

  return (
    <div className="space-y-4 sm:space-y-5">
      {items.map((item, idx) => (
        <div key={idx} className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 transition">
          <button
            onClick={() => toggle(idx)}
            className="w-full p-5 sm:p-6 text-left flex items-center justify-between font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <span>{item.q}</span>
            <HiChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
          </button>
          {openIdx === idx && (
            <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-4">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
