import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { HiStar, HiOutlineHeart, HiHeart, HiOutlineSun, HiOutlineCalendar } from 'react-icons/hi2';

export const DestinationCard = ({ destination }) => {
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(destination.id);

  return (
    <div className="group glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col hover:-translate-y-2">
      
      {/* Equal Ratio Image Container */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
        <img
          src={destination.bannerImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-black/30" />

        {/* Wishlist Bookmark Button */}
        <button
          onClick={() => toggleWishlist(destination)}
          className="absolute top-4 right-4 p-3 rounded-2xl glass-panel text-white hover:scale-110 active:scale-95 transition shadow-lg"
        >
          {saved ? <HiHeart className="w-5 h-5 text-rose-500" /> : <HiOutlineHeart className="w-5 h-5 text-white" />}
        </button>

        {/* State Badge */}
        <span className="absolute top-4 left-4 px-3.5 py-1.5 rounded-2xl bg-black/50 backdrop-blur text-white text-xs font-bold tracking-wide border border-white/20">
          📍 {destination.state}
        </span>

        {/* Rating Pill */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur text-xs font-extrabold text-slate-900 dark:text-white shadow-lg">
          <HiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{destination.rating}</span>
          <span className="text-slate-400 font-normal">({destination.reviewsCount})</span>
        </div>

        {/* Crowd Indicator */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-black/70 backdrop-blur text-[11px] font-extrabold text-white border border-white/10">
          <span className={`w-2 h-2 rounded-full ${destination.crowdBadgeColor}`} />
          <span>{destination.crowdLevel}</span>
        </div>
      </div>

      {/* Uniform Content Body Padding */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {destination.name}
            </h3>
            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl">
              {destination.category}
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {destination.title}
          </p>

          <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed pt-1">
            {destination.description}
          </p>
        </div>

        {/* Weather & Best Visit Time */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
            <HiOutlineSun className="w-4 h-4 text-amber-500 shrink-0" />
            <span>{destination.weather}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
            <HiOutlineCalendar className="w-4 h-4 text-teal-500 shrink-0" />
            <span>{destination.bestTime}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link
          to={`/destinations/${destination.id}`}
          className="w-full py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-800 dark:text-slate-200 font-extrabold text-xs text-center transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white shadow-sm"
        >
          <span>Explore Destination</span>
          <span>→</span>
        </Link>
      </div>

    </div>
  );
};
