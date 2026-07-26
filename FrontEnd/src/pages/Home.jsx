import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinationsData';
import { temples } from '../data/templesData';
import { faresMatrix } from '../data/faresData';
import { reviews } from '../data/reviewsData';
import { DestinationCard } from '../components/DestinationCard';
import { FeatureCard } from '../components/FeatureCard';
import { TempleCard } from '../components/TempleCard';
import { FareCard } from '../components/FareCard';
import { ReviewCard } from '../components/ReviewCard';
import { FAQ } from '../components/FAQ';
import { 
  HiOutlineSparkles, 
  HiOutlineCalculator, 
  HiOutlineShieldCheck, 
  HiOutlineExclamationTriangle, 
  HiOutlineMap, 
  HiOutlineUsers,
  HiOutlineMagnifyingGlass,
  HiOutlineCalendar,
  HiOutlineBuildingStorefront,
  HiOutlineBuildingLibrary,
  HiOutlineArrowRight,
  HiStar
} from 'react-icons/hi2';
import { TbCompass, TbBuildingChurch } from 'react-icons/tb';

export const Home = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [budget, setBudget] = useState('any');
  const [days, setDays] = useState('3');
  const [activeSearchTab, setActiveSearchTab] = useState('planner'); // 'planner' | 'fare' | 'temple'

  // Inline Quick Fare Calculator State
  const [fareFrom, setFareFrom] = useState('Mathura Junction Railway Station');
  const [fareTo, setFareTo] = useState('Shri Krishna Janmabhoomi');

  const selectedFare = faresMatrix.find(
    f => f.from.toLowerCase().includes(fareFrom.toLowerCase().split(' ')[0]) || f.to.toLowerCase().includes(fareTo.toLowerCase().split(' ')[0])
  ) || faresMatrix[0];

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (activeSearchTab === 'fare') {
      navigate('/fare-checker');
      return;
    }
    if (activeSearchTab === 'temple') {
      navigate('/temple-guide');
      return;
    }
    if (searchQuery.trim()) {
      const match = destinations.find(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()));
      if (match) {
        navigate(`/destinations/${match.id}`);
        return;
      }
    }
    navigate('/ai-planner');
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

  const homeFaqs = [
    { q: 'What makes YatriHub unique for Indian travelers?', a: 'YatriHub is specifically designed for Indian pilgrims and tourists. It combines AI trip planning with anti-overcharging fair fare meters, live temple darshan timings, dress code alerts, and 24/7 panic SOS assistance.' },
    { q: 'How does the Fair Fare Checker prevent overcharging?', a: 'We benchmark standard rates for E-Rickshaws, Auto Rickshaws, Cabs, and Buses based on official municipal fares and verified local commuter feedback.' },
    { q: 'Can I filter restaurants by Pure Veg or Jain food?', a: 'Yes! Our Food Explorer features dedicated filters for 100% Pure Veg (Sattvik) and Jain-friendly dining (no onion, garlic, or root vegetables).' }
  ];

  return (
    <div className="w-full space-y-16 sm:space-y-24 lg:space-y-28 pb-20">
      
      {/* 1. GRAND HERO SECTION */}
      <section className="relative min-h-[80vh] w-full flex items-center justify-center pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 overflow-hidden">
        
        {/* Cinematic Backdrop Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=2000&q=80"
            alt="YatriHub Sacred Heritage Background"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/60 to-slate-950/90" />
        </div>

        {/* Ambient Glow Bubbles */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

        {/* Hero Main Content */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-14 text-center space-y-10">
          
          {/* Version & Tagline Pill */}
          <div className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full glass-panel border border-white/30 text-white text-xs sm:text-sm font-bold shadow-2xl animate-fadeDown">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <span>Travel Smart • Pay Fair • Stay Safe</span>
            <span className="bg-gradient-to-r from-amber-500 to-rose-500 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
              v2.0
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight">
            India's #1 AI Copilot for <br />
            <span className="bg-gradient-to-r from-blue-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">
              Smart & Safe Travel
            </span>
          </h1>

          <p className="text-base sm:text-xl text-slate-300 max-w-3xl mx-auto font-light leading-relaxed">
            Plan personalized itineraries with AI, verify standard auto & cab fares, check live temple darshan wait times, and stay safe with 1-tap SOS assistance.
          </p>

          {/* Interactive Multi-Tab Search Box */}
          <div className="glass-panel p-6 sm:p-10 lg:p-12 rounded-3xl w-full max-w-5xl mx-auto shadow-2xl border border-white/30 text-left space-y-6">
            
            {/* Search Tabs */}
            <div className="flex items-center gap-3 border-b border-white/10 pb-4 overflow-x-auto">
              <button
                type="button"
                onClick={() => setActiveSearchTab('planner')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                  activeSearchTab === 'planner'
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <HiOutlineSparkles className="w-4 h-4 text-amber-400" />
                <span>AI Trip Planner</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSearchTab('fare')}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                  activeSearchTab === 'fare'
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <HiOutlineCalculator className="w-4 h-4" />
                <span>Fair Fare Checker</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSearchTab('temple')}
                className={`px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold transition flex items-center gap-2 ${
                  activeSearchTab === 'temple'
                    ? 'bg-amber-600 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <TbBuildingChurch className="w-4 h-4" />
                <span>Temple Darshan Guide</span>
              </button>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleHeroSearch} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Field 1 */}
              <div className="p-4 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10 space-y-1">
                <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                  Destination
                </label>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Mathura, Vrindavan, Kashi..."
                  className="w-full bg-transparent text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none font-medium"
                />
              </div>

              {/* Field 2 */}
              <div className="p-4 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10 space-y-1">
                <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                  Budget / Day
                </label>
                <select
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none font-medium cursor-pointer"
                >
                  <option value="any" className="text-slate-900">Any Budget</option>
                  <option value="budget" className="text-slate-900">Budget (Under ₹1,500)</option>
                  <option value="medium" className="text-slate-900">Mid-Range (₹1,500 - ₹3,500)</option>
                  <option value="luxury" className="text-slate-900">Luxury (₹3,500+)</option>
                </select>
              </div>

              {/* Field 3 */}
              <div className="p-4 bg-white/10 dark:bg-slate-900/60 rounded-2xl border border-white/10 space-y-1">
                <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider">
                  Duration
                </label>
                <select
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="w-full bg-transparent text-xs sm:text-sm text-white focus:outline-none font-medium cursor-pointer"
                >
                  <option value="1" className="text-slate-900">1 Day Express</option>
                  <option value="3" className="text-slate-900">2 - 3 Days</option>
                  <option value="5" className="text-slate-900">4 - 7 Days</option>
                </select>
              </div>

              {/* CTA Button */}
              <button
                type="submit"
                className="py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 hover:from-blue-700 hover:to-amber-600 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-blue-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <HiOutlineSparkles className="w-5 h-5 animate-pulse" />
                <span>Plan My Trip</span>
              </button>

            </form>

          </div>

          {/* Floating Impact Stats Banner */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto pt-6 text-white">
            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-white/20 text-center space-y-1">
              <h3 className="text-2xl sm:text-4xl font-black text-blue-400">50,000+</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-semibold">Smart Trips Planned</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-white/20 text-center space-y-1">
              <h3 className="text-2xl sm:text-4xl font-black text-emerald-400">₹1.2Cr+</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-semibold">Overcharging Saved</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-white/20 text-center space-y-1">
              <h3 className="text-2xl sm:text-4xl font-black text-amber-400">100%</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-semibold">Verified Temple Guides</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-white/20 text-center space-y-1">
              <h3 className="text-2xl sm:text-4xl font-black text-rose-400">24/7</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-semibold">Panic SOS Protection</p>
            </div>
          </div>

        </div>

      </section>

      {/* 2. REALTIME LIVE DARSHAN & CROWD TICKER */}
      <section className="w-full bg-slate-900 py-3.5 border-y border-slate-800 text-xs font-semibold text-slate-300 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 no-scrollbar overflow-x-auto whitespace-nowrap">
          <span className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Live Status Ticker:
          </span>
          <span className="text-emerald-400">🟢 Banke Bihari Vrindavan: Open Now (Wait ~35m)</span>
          <span>•</span>
          <span className="text-amber-400">🟡 Kashi Vishwanath Corridor: Moderate Rush (Wait ~45m)</span>
          <span>•</span>
          <span className="text-emerald-400">🟢 Shri Ram Janmabhoomi Ayodhya: Smooth Entry</span>
          <span>•</span>
          <span className="text-rose-400">🔴 Taj Mahal Agra: High Weekend Crowd</span>
        </div>
      </section>

      {/* 3. POPULAR DESTINATIONS GRID */}
      <section className="w-full px-6 sm:px-10 lg:px-12 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
              Top Sacred & Cultural Hubs
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mt-1">
              Explore Popular Indian Destinations
            </h2>
          </div>
          <Link
            to="/destinations"
            className="text-sm font-extrabold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1.5"
          >
            <span>View All Destinations</span>
            <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 lg:gap-10">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </section>

      {/* 4. SMART FEATURE CARDS SHOWCASE */}
      <section className="w-full px-6 sm:px-10 lg:px-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-teal-500 uppercase tracking-widest">
            Built For Indian Travelers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
            Smart Features to Travel Fair & Stay Safe
          </h2>
          <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Every feature engineered to eliminate travel stress, fake guide scams, and unexpected transport surges.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {featureCards.map((feat, idx) => (
            <FeatureCard key={idx} {...feat} />
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE FAIR FARE CALCULATOR WIDGET ON HOMEPAGE */}
      <section className="w-full px-6 sm:px-10 lg:px-12">
        <div className="p-8 sm:p-12 lg:p-16 rounded-3xl bg-gradient-to-r from-blue-950 via-slate-900 to-slate-950 text-white shadow-2xl relative overflow-hidden border border-blue-500/30">
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            <div className="space-y-6">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-extrabold uppercase tracking-wider border border-emerald-500/30">
                🛡️ Standard Rate Guarantee
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                Check Standard Auto & Cab Fares Before You Pay
              </h2>
              <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
                Enter your pickup railway station or landmark and destination to view exact minimum, average, and maximum standard rates.
              </p>

              {/* Location Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Pickup Point</label>
                  <input
                    type="text"
                    value={fareFrom}
                    onChange={(e) => setFareFrom(e.target.value)}
                    className="w-full p-3.5 rounded-2xl bg-white/10 border border-white/20 text-xs text-white placeholder-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Destination Point</label>
                  <input
                    type="text"
                    value={fareTo}
                    onChange={(e) => setFareTo(e.target.value)}
                    className="w-full p-3.5 rounded-2xl bg-white/10 border border-white/20 text-xs text-white placeholder-slate-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Link
                  to="/fare-checker"
                  className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black text-xs sm:text-sm hover:scale-105 transition-transform inline-flex items-center gap-2 shadow-lg"
                >
                  <HiOutlineCalculator className="w-5 h-5" />
                  <span>Open Full Fair Fare Calculator</span>
                </Link>
              </div>
            </div>

            {/* Live Fare Card Result */}
            <div>
              {selectedFare && <FareCard fare={selectedFare} />}
            </div>

          </div>

        </div>
      </section>

      {/* 6. TEMPLE DARSHAN HIGHLIGHTS */}
      <section className="w-full px-6 sm:px-10 lg:px-12 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-xs font-extrabold text-amber-500 uppercase tracking-widest flex items-center gap-1.5">
              <TbBuildingChurch className="w-4 h-4" /> Live Sacred Darshan Status
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white mt-1">
              Temple Darshan & Dress Code Directory
            </h2>
          </div>
          <Link
            to="/temple-guide"
            className="text-sm font-extrabold text-amber-500 hover:underline flex items-center gap-1.5"
          >
            <span>View All Temples</span>
            <HiOutlineArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {temples.slice(0, 2).map((t) => (
            <TempleCard key={t.id} temple={t} />
          ))}
        </div>
      </section>

      {/* 7. REVIEWS & COMMUNITY STORIES */}
      <section className="w-full px-6 sm:px-10 lg:px-12 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-xs font-extrabold text-amber-500 uppercase tracking-widest">
            Loved By Thousands
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
            Real Stories From Verified Travelers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {reviews.map((rev) => (
            <ReviewCard key={rev.id} review={rev} />
          ))}
        </div>
      </section>

      {/* 8. FAQ ACCORDION SECTION */}
      <section className="w-full px-6 sm:px-10 lg:px-12 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <FAQ items={homeFaqs} />
      </section>

      {/* 9. BOTTOM APP & NEWSLETTER CTA BANNER */}
      <section className="w-full px-6 sm:px-10 lg:px-12">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 text-white text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="px-3.5 py-1 rounded-full bg-white/20 backdrop-blur text-xs font-extrabold uppercase">
              🚀 Ready To Travel Smart?
            </span>
            <h2 className="text-3xl sm:text-5xl font-black">
              Start Planning Your Next Trip With YatriHub
            </h2>
            <p className="text-xs sm:text-sm text-blue-100">
              Join over 50,000+ smart Indian tourists and pilgrims today.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              to="/ai-planner"
              className="px-8 py-3.5 rounded-2xl bg-white text-slate-900 font-extrabold text-xs sm:text-sm shadow-xl hover:scale-105 transition"
            >
              Plan Trip with AI →
            </Link>
            <Link
              to="/fare-checker"
              className="px-8 py-3.5 rounded-2xl bg-black/30 backdrop-blur text-white font-extrabold text-xs sm:text-sm border border-white/30 hover:bg-black/40 transition"
            >
              Check Fair Fares
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
