import React from 'react';
import { HiStar, HiOutlineCheckCircle } from 'react-icons/hi2';

export const ReviewCard = ({ review }) => {
  return (
    <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-5 flex flex-col justify-between hover:shadow-xl transition">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={review.avatar}
              alt={review.user}
              className="w-11 h-11 rounded-2xl object-cover border border-slate-200 dark:border-slate-700"
            />
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-1.5">
                {review.user}
                {review.verifiedPurchase && (
                  <span className="text-emerald-500" title="Verified Traveler">
                    <HiOutlineCheckCircle className="w-4 h-4" />
                  </span>
                )}
              </h4>
              <p className="text-xs text-slate-400">Visited {review.city} • {review.date}</p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 text-amber-400">
            {[...Array(review.rating)].map((_, i) => (
              <HiStar key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 italic leading-relaxed">
          "{review.comment}"
        </p>
      </div>
    </div>
  );
};
