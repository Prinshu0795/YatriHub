import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useWishlist } from '../context/WishlistContext';
import { DestinationCard } from '../components/DestinationCard';
import { Link } from 'react-router-dom';

export const WishlistPage = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Saved Wishlist' }]} />

      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Your Saved Destinations ({wishlist.length})</h1>
        <p className="text-xs text-slate-500 mt-1">Bookmarked places and itineraries for future travel.</p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {wishlist.map(dest => <DestinationCard key={dest.id} destination={dest} />)}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-12 text-center space-y-4">
          <p className="text-5xl">❤️</p>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Your Wishlist is Empty</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">Explore destinations and tap the heart icon to save your favorite spots.</p>
          <Link to="/destinations" className="inline-block px-6 py-3 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow">
            Explore Destinations →
          </Link>
        </div>
      )}
    </div>
  );
};
