import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { MapCard } from '../components/MapCard';
import { 
  HiOutlineMap, 
  HiOutlineClock, 
  HiOutlineShieldCheck, 
  HiOutlineCurrencyRupee,
  HiOutlineAcademicCap
} from 'react-icons/hi2';

export const SmartRoutePlanner = () => {
  const [selectedRoute, setSelectedRoute] = useState('cheapest');

  const routes = {
    cheapest: {
      title: 'Cheapest E-Rickshaw Route',
      time: '18 Mins',
      distance: '4.2 km',
      cost: '₹25 / seat',
      safetyScore: '9.8 / 10',
      type: 'E-Rickshaw Shared',
      color: 'border-emerald-500 bg-emerald-500/10 text-emerald-600',
      stops: [
        'Mathura Junction Railway Station',
        'Holigate Bazaar Crossing',
        'Dwarkadhish Temple Gate',
        'Shri Krishna Janmabhoomi'
      ],
      coords: [27.4924, 77.6737]
    },
    fastest: {
      title: 'Fastest Highway Bypass Route',
      time: '12 Mins',
      distance: '5.6 km',
      cost: '₹120 (Private Cab)',
      safetyScore: '9.9 / 10',
      type: 'AC Cab / Auto',
      color: 'border-blue-500 bg-blue-500/10 text-blue-600',
      stops: [
        'Mathura Junction Railway Station',
        'NH-19 Expressway Link',
        'Janmabhoomi North Gate'
      ],
      coords: [27.495, 77.67]
    },
    walking: {
      title: 'Heritage Alley Walking Tour',
      time: '45 Mins',
      distance: '3.1 km',
      cost: '₹0 (Free)',
      safetyScore: '9.5 / 10',
      type: 'Pedestrian Walk',
      color: 'border-purple-500 bg-purple-500/10 text-purple-600',
      stops: [
        'Station Gate 1',
        'Chhatta Bazaar Sweet Shops',
        'Vishram Ghat Waterfront',
        'Janmabhoomi Inner Corridor'
      ],
      coords: [27.49, 77.675]
    },
    temple: {
      title: 'Spiritual Temple Darshan Loop',
      time: '35 Mins',
      distance: '6.8 km',
      cost: '₹40 / seat',
      safetyScore: '10 / 10',
      type: 'Temple Bus Shuttle',
      color: 'border-amber-500 bg-amber-500/10 text-amber-600',
      stops: [
        'Bhuteshwar Mandir',
        'Gita Mandir',
        'Potara Kund',
        'Shri Krishna Janmabhoomi'
      ],
      coords: [27.50, 77.68]
    }
  };

  const activeRoute = routes[selectedRoute];

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      
      <Breadcrumbs items={[{ label: 'Smart Route Planner' }]} />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-2">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            AI Map & Alley Navigator
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
            Smart Travel Routes & Navigation
          </h1>
          <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Avoid traffic bottlenecks and crowded alleyways with live route optimization.
          </p>
        </div>
      </div>

      {/* Split View: Sidebar Route Controls + Interactive Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Sidebar Selector */}
        <div className="lg:col-span-4 space-y-5">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">Select Route Preference</h3>

          <div className="space-y-3">
            {Object.keys(routes).map((key) => {
              const r = routes[key];
              const isSelected = selectedRoute === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedRoute(key)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all duration-300 ${
                    isSelected
                      ? `glass-card ${r.color} border-2 shadow-lg scale-[1.02]`
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm">{r.title}</h4>
                    <span className="text-xs font-bold">{r.cost}</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs mt-2 text-slate-500 dark:text-slate-400">
                    <span>⏱️ {r.time}</span>
                    <span>•</span>
                    <span>📏 {r.distance}</span>
                    <span>•</span>
                    <span>🛡️ {r.safetyScore}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Route Waypoints */}
          <div className="glass-card p-5 rounded-3xl space-y-3 border border-slate-200 dark:border-slate-800">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider">
              Route Waypoints ({activeRoute.stops.length} Stops)
            </h4>
            <div className="space-y-2 text-xs">
              {activeRoute.stops.map((stop, i) => (
                <div key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <span className="w-5 h-5 rounded-full bg-blue-600/10 text-blue-600 font-bold text-[10px] flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{stop}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Interactive Leaflet Map Column */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Showing interactive map preview for <strong>{activeRoute.title}</strong></span>
            <span className="text-emerald-500 font-semibold">● GPS Live Sync Active</span>
          </div>
          <MapCard
            center={activeRoute.coords}
            zoom={13}
            height="520px"
            markers={activeRoute.stops.map((stop, idx) => ({
              title: `Stop ${idx + 1}: ${stop}`,
              coords: [activeRoute.coords[0] + (idx * 0.005), activeRoute.coords[1] + (idx * 0.005)],
              description: `Part of ${activeRoute.title}`
            }))}
          />
        </div>

      </div>

    </div>
  );
};
