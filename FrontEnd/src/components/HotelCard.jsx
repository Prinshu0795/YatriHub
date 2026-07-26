import React from 'react';
import { HiStar, HiOutlineMapPin, HiOutlineWifi, HiOutlineCheck } from 'react-icons/hi2';

export const HotelCard = ({ hotel }) => {
  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row">
      <div className="relative md:w-2/5 h-48 md:h-auto bg-slate-200">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="w-full h-full object-cover"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-blue-600 text-white font-bold text-xs shadow">
          {hotel.category}
        </span>
      </div>

      <div className="p-5 md:w-3/5 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{hotel.name}</h3>
            <div className="flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-xl font-bold text-xs">
              <HiStar className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{hotel.rating}</span>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
            <HiOutlineMapPin className="w-4 h-4 text-blue-500 shrink-0" />
            {hotel.distanceToCenter}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-3">
            {hotel.amenities.map((amenity, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                • {amenity}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400">Starting from</span>
            <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
              ₹{hotel.pricePerNight} <span className="text-xs font-normal text-slate-500">/ night</span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => alert(`🏨 Booking inquiry submitted for ${hotel.name} (₹${hotel.pricePerNight}/night).\nOur travel executive will call you to confirm your stay!`)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition shadow cursor-pointer active:scale-95"
          >
            Book Stay
          </button>
        </div>
      </div>
    </div>
  );
};
