import React from 'react';
import { Link } from 'react-router-dom';

export const FeatureCard = ({ title, description, icon: Icon, badge, link, gradient }) => {
  return (
    <Link
      to={link}
      className="group relative p-6 sm:p-8 rounded-3xl glass-card border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${gradient} opacity-10 rounded-bl-full group-hover:scale-150 transition-transform duration-500`} />

      <div>
        <div className="flex items-center justify-between mb-5">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${gradient} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-7 h-7" />
          </div>
          {badge && (
            <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              {badge}
            </span>
          )}
        </div>

        <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
          {title}
        </h3>
        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform">
        <span>Try Feature Now</span>
        <span>→</span>
      </div>
    </Link>
  );
};
