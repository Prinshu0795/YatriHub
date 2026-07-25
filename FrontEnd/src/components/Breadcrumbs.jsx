import React from 'react';
import { Link } from 'react-router-dom';
import { HiChevronRight, HiOutlineHome } from 'react-icons/hi2';

export const Breadcrumbs = ({ items = [] }) => {
  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 py-2">
      <Link to="/" className="flex items-center gap-1 hover:text-blue-600 transition">
        <HiOutlineHome className="w-4 h-4" />
        <span>Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <HiChevronRight className="w-3 h-3 text-slate-400" />
          {item.path ? (
            <Link to={item.path} className="hover:text-blue-600 transition">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-slate-800 dark:text-slate-200">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
