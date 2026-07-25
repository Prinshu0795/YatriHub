import React from 'react';

export const Gallery = ({ images = [] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((img, i) => (
        <div key={i} className="group relative h-48 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow">
          <img
            src={img}
            alt={`Gallery photo ${i + 1}`}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3 text-white text-xs font-semibold">
            <span>📷 Tap to enlarge view</span>
          </div>
        </div>
      ))}
    </div>
  );
};
