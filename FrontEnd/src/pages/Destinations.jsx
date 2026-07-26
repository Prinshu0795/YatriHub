import React, { useState } from 'react';
import { destinations } from '../data/destinationsData';
import { DestinationCard } from '../components/DestinationCard';
import { PageHeaderHero } from '../components/PageHeaderHero';
import { HiOutlineMagnifyingGlass } from 'react-icons/hi2';

export const Destinations = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Spiritual', 'Heritage', 'Culture', 'Beach'];

  const filtered = destinations.filter((dest) => {
    const matchesSearch = dest.name.toLowerCase().includes(search.toLowerCase()) || dest.state.toLowerCase().includes(search.toLowerCase());
    const matchesCat = category === 'All' || dest.category === category;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="w-full space-y-12 pb-24">
      
      {/* Full-Page Backdrop Hero Header */}
      <PageHeaderHero
        title="Explore All Destinations"
        subtitle="Browse crowd predictions, live weather, best visit times, and sacred temple guides across India."
        category="Handpicked Indian Travel Hubs"
        breadcrumbLabel="Destinations"
        bgImage="https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=2000&q=80"
      />

      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-24 space-y-12">

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 glass-panel p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
          <div className="relative flex-1 sm:w-80">
            <HiOutlineMagnifyingGlass className="w-6 h-6 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by city or state..."
              className="w-full pl-12 pr-5 py-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm sm:text-base text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm font-semibold"
            />
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black transition cursor-pointer ${
                  category === cat
                    ? 'bg-blue-600 text-white shadow'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Destination Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-12">
          {filtered.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      ) : (
        <div className="glass-card rounded-3xl p-16 text-center space-y-4">
          <p className="text-5xl">🔍</p>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">No destinations found</h3>
          <p className="text-sm text-slate-500">Try searching for "Mathura", "Varanasi", or "Goa".</p>
        </div>
      )}

    </div>
  );
};
