import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { HiStar, HiOutlineHeart, HiHeart, HiOutlineSun, HiOutlineCalendar } from 'react-icons/hi2';

export const DestinationCard = ({ destination }) => {
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(destination.id);

  return (
    <div className="group relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800/80 shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col justify-end min-h-[28rem] sm:min-h-[32rem] hover:-translate-y-2">
      
      {/* 100% Full Card Background Image */}
      <img
        src={destination.bannerImage}
        alt={destination.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/30" />

      {/* Top Badges */}
      <div className="absolute top-4 inset-x-4 flex items-center justify-between z-10">
        <span className="px-4 py-2 rounded-2xl bg-black/60 backdrop-blur text-white text-xs font-bold tracking-wide border border-white/20">
          📍 {destination.state}
        </span>

        {/* Wishlist Bookmark Button */}
        <button
          onClick={() => toggleWishlist(destination)}
          className="p-3 rounded-2xl glass-panel text-white hover:scale-110 active:scale-95 transition shadow-lg cursor-pointer"
        >
          {saved ? <HiHeart className="w-5 h-5 text-rose-500" /> : <HiOutlineHeart className="w-5 h-5 text-white" />}
        </button>
      </div>

      {/* Card Content Overlay */}
      <div className="relative z-10 p-6 sm:p-8 space-y-4">
        
        {/* Rating & Crowd Badges */}
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur font-extrabold text-slate-900 dark:text-white shadow-md">
            <HiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{destination.rating}</span>
            <span className="text-slate-400 font-normal">({destination.reviewsCount})</span>
          </div>

          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-black/70 backdrop-blur font-extrabold text-white border border-white/20">
            <span className={`w-2 h-2 rounded-full ${destination.crowdBadgeColor}`} />
            <span>{destination.crowdLevel}</span>
          </div>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-1 text-white">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-black text-white group-hover:text-amber-400 transition-colors leading-tight">
              {destination.name}
            </h3>
            <span className="text-[11px] font-extrabold text-emerald-300 bg-emerald-500/20 backdrop-blur border border-emerald-500/30 px-3 py-1 rounded-xl">
              {destination.category}
            </span>
          </div>
          <p className="text-xs font-medium text-slate-300">
            {destination.title}
          </p>
          <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed pt-1 font-normal">
            {destination.description}
          </p>
        </div>

        {/* Weather & Visit Info */}
        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15 text-xs text-slate-200">
          <div className="flex items-center gap-1.5 font-medium">
            <HiOutlineSun className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{destination.weather}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium">
            <HiOutlineCalendar className="w-4 h-4 text-teal-300 shrink-0" />
            <span>{destination.bestTime}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link
          to={`/destinations/${destination.id}`}
          className="w-full py-3.5 rounded-2xl bg-white/20 hover:bg-amber-500 hover:text-slate-950 text-white font-black text-xs text-center transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur border border-white/30 shadow-lg cursor-pointer"
        >
          <span>Explore Destination</span>
          <span>→</span>
        </Link>

      </div>

    </div>
  );
};
