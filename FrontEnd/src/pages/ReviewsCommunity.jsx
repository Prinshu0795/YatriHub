import React from 'react';
import { reviews } from '../data/reviewsData';
import { ReviewCard } from '../components/ReviewCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const ReviewsCommunity = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Reviews & Community' }]} />

      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Community Reviews & Stories</h1>
        <p className="text-xs text-slate-500">Read verified experiences from pilgrims and travelers across India.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map(r => <ReviewCard key={r.id} review={r} />)}
      </div>
    </div>
  );
};
