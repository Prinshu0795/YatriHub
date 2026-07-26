import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { EmergencyButton } from '../components/EmergencyButton';
import { MapCard } from '../components/MapCard';
import { 
  HiOutlineExclamationTriangle, 
  HiOutlineShare, 
  HiOutlinePhone, 
  HiOutlineCheckCircle,
  HiOutlineMapPin
} from 'react-icons/hi2';

export const EmergencySOS = () => {
  const [sosActive, setSosActive] = useState(false);
  const [copiedLocation, setCopiedLocation] = useState(false);

  const handleCall = (num, label) => {
    alert(`[Simulated Emergency Dialing]: Calling ${label} at ${num}`);
  };

  const handleSOSAlert = () => {
    setSosActive(true);
    setTimeout(() => {
      alert("🚨 SOS Alert Dispatched! Live GPS coordinates [27.4924° N, 77.6737° E] sent to registered family contacts and Tourist Police Helpline.");
    }, 500);
  };

  const copyLiveLocation = () => {
    navigator.clipboard?.writeText("https://maps.google.com/?q=27.4924,77.6737");
    setCopiedLocation(true);
    setTimeout(() => setCopiedLocation(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      
      <Breadcrumbs items={[{ label: 'Emergency SOS & Safety' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400 font-extrabold text-xs">
          <HiOutlineExclamationTriangle className="w-4 h-4 animate-pulse text-rose-600" /> 24/7 Rapid Tourist Safety Hub
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Emergency SOS & Assistance
        </h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Instant 1-tap SOS trigger, verified helpline hotlines, live location sharing, and nearby hospital networks.
        </p>
      </div>

      {/* PANIC SOS DISPATCH BUTTON */}
      <div className="glass-card rounded-3xl p-8 border-2 border-rose-500/40 bg-gradient-to-br from-rose-500/10 via-red-500/5 to-slate-900/5 text-center space-y-6 shadow-2xl">
        <div className="space-y-2">
          <h2 className="text-2xl font-black text-rose-600 dark:text-rose-400">
            {sosActive ? "🚨 EMERGENCY SOS ACTIVATED!" : "Tap Big SOS Button for Emergency Dispatch"}
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto">
            Broadcasting live GPS coordinates to nearest Tourist Police Control Room and pre-configured emergency contacts.
          </p>
        </div>

        {/* Huge Pulse SOS Button */}
        <div className="flex justify-center py-4">
          <button
            onClick={handleSOSAlert}
            className={`relative w-44 h-44 rounded-full font-black text-3xl text-white shadow-2xl flex flex-col items-center justify-center transition-all duration-300 ${
              sosActive
                ? 'bg-rose-600 animate-ping ring-8 ring-rose-400'
                : 'bg-gradient-to-tr from-rose-600 to-red-500 hover:scale-110 active:scale-95 shadow-rose-500/50'
            }`}
          >
            <span className="text-4xl">🚨</span>
            <span className="tracking-wider">S O S</span>
            <span className="text-[10px] font-normal opacity-90 mt-1">PRESS FOR HELP</span>
          </button>
        </div>

        {/* Live Location Share Simulator */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={copyLiveLocation}
            className="px-5 py-2.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow flex items-center gap-2"
          >
            {copiedLocation ? <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400" /> : <HiOutlineShare className="w-4 h-4" />}
            <span>{copiedLocation ? "Location Link Copied!" : "Share Live GPS Location"}</span>
          </button>
        </div>
      </div>

      {/* QUICK HELPLINE HOTLINES GRID */}
      <div className="space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-lg">Instant Helpline Hotlines</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <EmergencyButton label="Tourist Police Control" number="112" color="from-rose-600 to-red-600" onClick={handleCall} />
          <EmergencyButton label="Medical Emergency" number="108" color="from-blue-600 to-teal-600" onClick={handleCall} />
          <EmergencyButton label="Women Helpline" number="1091" color="from-purple-600 to-indigo-600" onClick={handleCall} />
        </div>
      </div>

      {/* NEARBY EMERGENCY MAP & HOSPITALS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card p-6 rounded-3xl space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
            <HiOutlineMapPin className="w-5 h-5 text-rose-500" /> Nearby Hospitals & Pharmacies
          </h3>
          <div className="space-y-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">District Civil Hospital</h4>
              <p className="text-slate-500">Distance: 1.8 km • 24/7 Trauma Care</p>
              <p className="text-rose-500 font-semibold">📞 +91 0565 2402222</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
              <h4 className="font-bold text-slate-900 dark:text-white">Apollo Pharmacy 24 Hours</h4>
              <p className="text-slate-500">Distance: 400m from Station Gate</p>
              <p className="text-emerald-500 font-semibold">🟢 Open 24 Hours</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Nearest Police & Medical Map</h3>
          <MapCard center={[27.4924, 77.6737]} zoom={14} height="280px" />
        </div>
      </div>

    </div>
  );
};
