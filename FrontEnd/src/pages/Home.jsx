import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinationsData';
import { reviews } from '../data/reviewsData';
import { DestinationCard } from '../components/DestinationCard';
import { FeatureCard } from '../components/FeatureCard';
import { ReviewCard } from '../components/ReviewCard';
import { 
  HiOutlineSparkles, 
  HiOutlineCalculator, 
  HiOutlineShieldCheck, 
  HiOutlineExclamationTriangle, 
  HiOutlineMap, 
  HiOutlineUsers,
  HiOutlineMagnifyingGlass,
  HiStar
} from 'react-icons/hi2';
import { TbCompass, TbBuildingChurch } from 'react-icons/tb';

export const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [budget, setBudget] = useState('any');
  const [days, setDays] = useState('3');
  const [travelType, setTravelType] = useState('Family');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const match = destinations.find(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
      if (match) {
        navigate(`/destinations/${match.id}`);
        return;
      }
    }
    navigate('/destinations');
  };

  const featureCards = [
    {
      title: 'AI Trip Planner',
      description: 'Get custom day-by-day itineraries tailored to your budget, family size, and dietary preferences.',
      icon: HiOutlineSparkles,
      badge: 'Smart AI',
      link: '/ai-planner',
      gradient: 'from-amber-500 to-rose-500'
    },
    {
      title: 'Fair Fare Checker',
      description: 'Never get overcharged by autos or cabs. Know government-approved standard fares.',
      icon: HiOutlineCalculator,
      badge: 'Zero Surge',
      link: '/fare-checker',
      gradient: 'from-emerald-500 to-teal-500'
    },
    {
      title: 'Temple Darshan Guide',
      description: 'Live temple opening/closing timings, dress codes, camera rules, and VIP queue tips.',
      icon: TbBuildingChurch,
      badge: 'Spiritual',
      link: '/temple-guide',
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      title: 'Emergency SOS',
      description: '1-tap panic SOS button, live location sharing, and nearest verified hospital & police map.',
      icon: HiOutlineExclamationTriangle,
      badge: '24/7 Safety',
      link: '/emergency',
      gradient: 'from-rose-600 to-red-600'
    },
    {
      title: 'Smart Navigation',
      description: 'Avoid crowded ghats and narrow alleys with optimized walking and spiritual route maps.',
      icon: HiOutlineMap,
      badge: 'Live Map',
      link: '/route-planner',
      gradient: 'from-purple-600 to-blue-500'
    },
    {
      title: 'Crowd Prediction',
      description: 'AI forecasts festive rush & queue wait times before you leave your hotel.',
      icon: HiOutlineUsers,
      badge: 'Realtime',
      link: '/destinations',
      gradient: 'from-teal-500 to-emerald-600'
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-8 pb-16 overflow-hidden">
        
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80"
            alt="Hero Travel Background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/95" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">
          
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-white/20 text-white text-xs font-semibold shadow-xl animate-fadeDown">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Travel Smart • Pay Fair • Stay Safe</span>
            <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full text-[10px] font-bold">New v2.0</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight">
            Your Ultimate AI Copilot for <br />
            <span className="bg-gradient-to-r from-blue-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">
              Smart & Safe Indian Travel
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Plan custom itineraries, verify fair auto & cab fares, check live temple darshan timings, and stay safe with 1-tap SOS assistance.
          </p>

          {/* Interactive Search Box Form */}
          <form
            onSubmit={handleHeroSearch}
            className="glass-panel p-4 rounded-3xl max-w-4xl mx-auto shadow-2xl border border-white/30 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-left"
          >
            {/* Input 1: Destination */}
            <div className="p-3 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10">
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                Where to?
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Mathura, Kashi, Ayodhya..."
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none font-medium"
              />
            </div>

            {/* Input 2: Budget */}
            <div className="p-3 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10">
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                Budget / Day
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-transparent text-sm text-white focus:outline-none font-medium cursor-pointer"
              >
                <option value="any" className="text-slate-900">Any Budget</option>
                <option value="budget" className="text-slate-900">Budget (Under ₹1,500)</option>
                <option value="medium" className="text-slate-900">Mid-Range (₹1,500 - ₹3,500)</option>
                <option value="luxury" className="text-slate-900">Luxury (₹3,500+)</option>
              </select>
            </div>

            {/* Input 3: Travel Days */}
            <div className="p-3 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10">
              <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                Duration
              </label>
              <select
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="w-full bg-transparent text-sm text-white focus:outline-none font-medium cursor-pointer"
              >
                <option value="1" className="text-slate-900">1 Day Express</option>
                <option value="3" className="text-slate-900">2 - 3 Days</option>
                <option value="5" className="text-slate-900">4 - 7 Days</option>
              </select>
            </div>

            {/* CTA Button */}
            <button
              type="submit"
              className="py-3 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 hover:from-blue-700 hover:to-amber-600 text-white font-bold text-sm shadow-xl shadow-blue-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <HiOutlineSparkles className="w-5 h-5 animate-pulse" />
              <span>Plan My Trip</span>
            </button>
          </form>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-medium text-slate-300 pt-4">
            <span className="flex items-center gap-1.5"><HiOutlineShieldCheck className="w-4 h-4 text-teal-400" /> 100% Verified Standard Fares</span>
            <span className="flex items-center gap-1.5"><TbBuildingChurch className="w-4 h-4 text-amber-400" /> Real-time Darshan Timings</span>
            <span className="flex items-center gap-1.5"><HiOutlineExclamationTriangle className="w-4 h-4 text-rose-400" /> 24/7 SOS Live Tracking</span>
          </div>

        </div>

      </section>

      {/* POPULAR DESTINATIONS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Top Sacred & Cultural Destinations
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
              Explore Popular Indian Hubs
            </h2>
          </div>
          <Link
            to="/destinations"
            className="text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>View All Destinations</span>
            <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {destinations.slice(0, 8).map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* SMART FEATURE CARDS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-extrabold text-teal-500 uppercase tracking-widest">
            Built For Modern Travelers
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Smart Features to Travel Fair & Stay Safe
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Every tool designed to solve real problems encountered by Indian tourists and pilgrims.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat, idx) => (
            <FeatureCard key={idx} {...feat} />
          ))}
        </div>
      </section>

      {/* QUICK FARE CHECKER DEMO WIDGET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 text-white shadow-2xl relative overflow-hidden border border-blue-500/30">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
                🛡️ Anti-Overcharging Guarantee
              </span>
              <h2 className="text-3xl font-black text-white">
                Check Standard Auto & Cab Fares Before You Pay
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Enter your pickup railway station or landmark and destination to view exact minimum, average, and maximum standard rates.
              </p>
              <div className="pt-2">
                <Link
                  to="/fare-checker"
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-extrabold text-sm hover:scale-105 transition-transform inline-flex items-center gap-2 shadow-lg"
                >
                  <HiOutlineCalculator className="w-5 h-5" />
                  <span>Open Fair Fare Calculator</span>
                </Link>
              </div>
            </div>

            {/* Simulated Live Fare Badge */}
            <div className="glass-panel p-6 rounded-3xl border border-white/20 space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Sample Calculation</span>
                <span className="text-emerald-400 font-bold">✓ Standard Verified</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/10 border border-white/10 space-y-2">
                <div className="text-xs text-slate-300">Mathura Junction ➔ Banke Bihari Temple</div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-black text-teal-300">₹30 - ₹50 <span className="text-xs font-normal text-slate-300">/ seat</span></span>
                  <span className="text-[10px] bg-teal-500/20 text-teal-200 px-2 py-0.5 rounded font-bold">Shared E-Rickshaw</span>
                </div>
              </div>
              <p className="text-[11px] text-slate-400">
                💡 Driver advice: Shared tempos leave every 5 minutes outside station gate 1.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS & COMMUNITY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-extrabold text-amber-500 uppercase tracking-widest">
            Loved By Thousands
          </span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Real Reviews From Smart Travelers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      </section>

    </div>
  );
};
