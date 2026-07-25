import React from 'react';
import { useWishlist } from '../context/WishlistContext';

export const Toast = () => {
  const { toastMessage } = useWishlist();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900/90 text-white text-xs font-semibold backdrop-blur shadow-2xl border border-slate-700 animate-scaleUp">
      {toastMessage}
    </div>
  );
};
