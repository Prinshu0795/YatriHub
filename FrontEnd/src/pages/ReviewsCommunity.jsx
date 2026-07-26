import React from 'react';
import { reviews } from '../data/reviewsData';
import { ReviewCard } from '../components/ReviewCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const ReviewsCommunity = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Reviews & Community' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Community Reviews & Stories</h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">Read verified experiences from pilgrims and travelers across India.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
        {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
      </div>
    </div>
  );
};
