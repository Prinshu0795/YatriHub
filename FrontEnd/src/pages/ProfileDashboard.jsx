import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useWishlist } from '../context/WishlistContext';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { HiOutlineUser, HiOutlineMap, HiOutlineCurrencyRupee, HiOutlineHeart, HiOutlineCheckBadge } from 'react-icons/hi2';

export const ProfileDashboard = () => {
  const { wishlist } = useWishlist();

  const travelStats = [
    { month: 'Jan', trips: 1, savedAmount: 450 },
    { month: 'Feb', trips: 2, savedAmount: 800 },
    { month: 'Mar', trips: 1, savedAmount: 350 },
    { month: 'Apr', trips: 3, savedAmount: 1200 },
    { month: 'May', trips: 2, savedAmount: 950 }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'My Profile' }]} />

      {/* User Header Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-teal-400 flex items-center justify-center text-white text-3xl font-extrabold shadow-xl">
          AK
        </div>

        <div className="text-center sm:text-left space-y-1">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Aarav K. Sharma</h1>
            <span className="text-blue-500" title="Verified Yatri"><HiOutlineCheckBadge className="w-5 h-5" /></span>
          </div>
          <p className="text-xs text-slate-500">Member since Jan 2026 • Pilgrim & Explorer</p>
          <div className="flex flex-wrap gap-2 pt-2">
            <span className="px-3 py-1 rounded-xl bg-blue-500/10 text-blue-600 font-bold text-xs">8 Cities Visited</span>
            <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 font-bold text-xs">₹3,750 Saved via Fair Fare</span>
          </div>
        </div>
      </div>

      {/* Analytics & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <span className="text-xs font-bold text-slate-400">SAVED PLACES</span>
          <h3 className="text-3xl font-black text-slate-900 dark:text-white">{wishlist.length}</h3>
        </div>
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <span className="text-xs font-bold text-slate-400">UPCOMING TRIPS</span>
          <h3 className="text-3xl font-black text-blue-600">1</h3>
          <p className="text-xs text-slate-500">Varanasi Kashi Vishwanath (15 Aug)</p>
        </div>
        <div className="glass-card p-6 rounded-3xl space-y-2">
          <span className="text-xs font-bold text-slate-400">SAFETY STATUS</span>
          <h3 className="text-3xl font-black text-emerald-500">Active</h3>
        </div>
      </div>

      {/* Recharts Bar Chart */}
      <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">Fair Fare Savings Overview (2026)</h3>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={travelStats}>
              <XAxis dataKey="month" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip formatter={(v) => `₹${v}`} />
              <Bar dataKey="savedAmount" fill="#14B8A6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
