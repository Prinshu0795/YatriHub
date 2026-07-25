import React, { useState } from 'react';
import { guidesData } from '../data/faresData';
import { GuideCard } from '../components/GuideCard';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const LocalGuides = () => {
  const [selectedGuide, setSelectedGuide] = useState(null);

  const handleBook = (guide) => {
    setSelectedGuide(guide);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Local Guides' }]} />

      <div>
        <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
          YatriHub Verified History Experts
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
          Hire Verified Local Tourist Guides
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Explore ancient temples, ghats, and hidden heritage alleys with certified local guides speaking your language.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {guidesData.map(g => <GuideCard key={g.id} guide={g} onBook={handleBook} />)}
      </div>

      {/* Booking Confirmation Modal */}
      {selectedGuide && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card rounded-3xl p-6 max-w-md w-full space-y-4 animate-scaleUp">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Book Tour with {selectedGuide.name}</h3>
            <p className="text-xs text-slate-500">Hourly Rate: ₹{selectedGuide.pricePerHour}/hr • {selectedGuide.city}</p>
            <div className="space-y-3">
              <input type="date" className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100" />
              <input type="text" placeholder="Your Phone Number" className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100" />
            </div>
            <div className="flex gap-2 pt-2">
              <button onClick={() => setSelectedGuide(null)} className="flex-1 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs font-bold">
                Cancel
              </button>
              <button
                onClick={() => { alert(`Booking request sent to ${selectedGuide.name}! They will call you shortly.`); setSelectedGuide(null); }}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold shadow"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
