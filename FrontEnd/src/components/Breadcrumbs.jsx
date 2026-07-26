import React from 'react';
import { Link } from 'react-router-dom';
import { HiChevronRight, HiOutlineHome } from 'react-icons/hi2';

export const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-slate-200/80 dark:border-slate-800/80 text-xs sm:text-sm font-extrabold text-slate-600 dark:text-slate-300 shadow-sm transition-all duration-300">
      <Link to="/" className="flex items-center gap-1.5 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
        <HiOutlineHome className="w-4 h-4 text-blue-500" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <HiChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
          {item.path ? (
            <Link to={item.path} className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="font-black text-slate-900 dark:text-white bg-blue-500/10 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-xl">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
