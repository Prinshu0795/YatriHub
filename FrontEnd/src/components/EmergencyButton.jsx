import React from 'react';
import { HiOutlineExclamationTriangle } from 'react-icons/hi2';

export const EmergencyButton = ({ label, number, color = "from-rose-600 to-red-600", onClick }) => {
  return (
    <button
      onClick={() => onClick(number, label)}
      className={`relative group w-full p-5 rounded-3xl bg-gradient-to-r ${color} text-white shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-between overflow-hidden`}
    >
      {/* Pulse ring background */}
      <span className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl group-hover:scale-150 transition-transform" />

      <div className="flex items-center gap-4 relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white font-bold">
          <HiOutlineExclamationTriangle className="w-7 h-7 animate-bounce" />
        </div>
        <div className="text-left">
          <h4 className="font-extrabold text-base tracking-wide">{label}</h4>
          <p className="text-xs text-white/80 font-mono">Dial Hotline: {number}</p>
        </div>
      </div>

      <div className="relative z-10 px-4 py-2 rounded-2xl bg-white text-slate-900 font-extrabold text-xs shadow">
        CALL NOW 📞
      </div>
    </button>
  );
};
