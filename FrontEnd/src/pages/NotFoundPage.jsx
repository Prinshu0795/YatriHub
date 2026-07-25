import React from 'react';
import { Link } from 'react-router-dom';
import { TbCompass } from 'react-icons/tb';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 space-y-6">
      <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-blue-600 via-teal-500 to-amber-500 flex items-center justify-center text-white text-5xl shadow-2xl animate-bounce">
        <TbCompass />
      </div>
      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold uppercase">404 Page Not Found</span>
        <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white">Lost Your Route?</h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
          The page or route you are trying to visit doesn't exist or has moved. Let us guide you back home.
        </p>
      </div>
      <Link to="/" className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-sm shadow-xl">
        Take Me Back Home 🏠
      </Link>
    </div>
  );
};
