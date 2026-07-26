import React from 'react';
import { Breadcrumbs } from './Breadcrumbs';

export const PageHeaderHero = ({ title, subtitle, category, bgImage, breadcrumbLabel }) => {
  return (
    <div className="relative w-full min-h-[20rem] sm:min-h-[26rem] lg:min-h-[30rem] flex items-center justify-center overflow-hidden">
      {/* 100% Full Page Width Backdrop Image */}
      <img
        src={bgImage || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80"}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/65 to-slate-950/95" />

      {/* Content Overlay Spanning Full Page */}
      <div className="relative z-10 w-full px-6 sm:px-12 lg:px-20 xl:px-24 py-12 sm:py-16 text-center space-y-4">
        {breadcrumbLabel && (
          <div className="flex justify-center">
            <Breadcrumbs items={[{ label: breadcrumbLabel }]} />
          </div>
        )}
        {category && (
          <span className="inline-block text-xs sm:text-sm font-extrabold text-amber-400 uppercase tracking-widest bg-amber-500/20 px-4 py-1.5 rounded-full backdrop-blur border border-amber-500/30">
            {category}
          </span>
        )}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-base sm:text-xl text-slate-300 max-w-4xl mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
