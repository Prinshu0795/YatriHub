import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useWishlist } from '../context/WishlistContext';
import { DestinationCard } from '../components/DestinationCard';
import { Link } from 'react-router-dom';

export const WishlistPage = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />

      <div className="space-y-2">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Your Saved Destinations ({wishlist.length})</h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">Bookmarked places and itineraries for future travel.</p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {wishlist.map(dest => <DestinationCard key={dest.id} destination={dest} />)}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-16 text-center space-y-5">
          <p className="text-6xl">❤️</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Your Wishlist is Empty</h3>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">Explore destinations and tap the heart icon to save your favorite spots.</p>
          <Link to="/destinations" className="inline-block px-8 py-4 rounded-2xl bg-blue-600 text-white font-extrabold text-xs sm:text-sm shadow-lg hover:scale-105 transition">
            Explore Destinations →
          </Link>
        </div>
      )}
    </div>
  );
};
