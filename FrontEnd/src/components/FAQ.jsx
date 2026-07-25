import React, { useState } from 'react';
import { HiChevronDown } from 'react-icons/hi2';

export const FAQ = ({ items = [] }) => {
  const [openIdx, setOpenIdx] = useState(null);

  const toggle = (idx) => setOpenIdx(openIdx === idx ? null : idx);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => (
        <div key={idx} className="glass-card rounded-2xl overflow-hidden border border-slate-200/80 dark:border-slate-800 transition">
          <button
            onClick={() => toggle(idx)}
            className="w-full p-4 text-left flex items-center justify-between font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            <span>{item.q}</span>
            <HiChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} />
          </button>
          {openIdx === idx && (
            <div className="px-4 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-3">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
