import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { HiStar, HiOutlineHeart, HiHeart, HiOutlineSun, HiOutlineUsers, HiOutlineCalendar } from 'react-icons/hi2';

export const DestinationCard = ({ destination }) => {
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(destination.id);

  return (
    <div className="group glass-card rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col hover:-translate-y-1.5 border border-slate-200/80 dark:border-slate-800">
      
      {/* Card Image Banner */}
      <div className="relative h-56 w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
        <img
          src={destination.bannerImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/20" />

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(destination)}
          className="absolute top-4 right-4 p-3 rounded-2xl glass-panel text-white hover:scale-110 active:scale-95 transition"
        >
          {saved ? <HiHeart className="w-5 h-5 text-rose-500" /> : <HiOutlineHeart className="w-5 h-5 text-white" />}
        </button>

        {/* State Tag */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-xl bg-black/40 backdrop-blur text-white text-xs font-medium tracking-wide">
          📍 {destination.state}
        </span>

        {/* Rating Pill */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 dark:bg-slate-900/90 backdrop-blur text-xs font-bold text-slate-800 dark:text-slate-100 shadow">
          <HiStar className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>{destination.rating}</span>
          <span className="text-slate-400 font-normal">({destination.reviewsCount})</span>
        </div>

        {/* Crowd Indicator */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur text-[11px] font-semibold text-white">
          <span className={`w-2 h-2 rounded-full ${destination.crowdBadgeColor}`} />
          <span>{destination.crowdLevel} Crowd</span>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {destination.name}
            </h3>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
              {destination.category}
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
            {destination.title}
          </p>

          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 line-clamp-2 leading-relaxed">
            {destination.description}
          </p>
        </div>

        {/* Weather & Best Time */}
        <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-200/60 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <HiOutlineSun className="w-4 h-4 text-amber-500" />
            <span>{destination.weather}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
            <HiOutlineCalendar className="w-4 h-4 text-teal-500" />
            <span>{destination.bestTime}</span>
          </div>
        </div>

        {/* Explore Button */}
        <Link
          to={`/destinations/${destination.id}`}
          className="w-full py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-slate-800 dark:text-slate-200 font-semibold text-xs text-center transition-all duration-300 flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white"
        >
          <span>Explore Destination</span>
          <span>→</span>
        </Link>
      </div>

    </div>
  );
};
