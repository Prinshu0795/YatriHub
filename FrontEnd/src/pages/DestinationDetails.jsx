import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { destinations } from '../data/destinationsData';
import { hotels } from '../data/hotelsData';
import { restaurants } from '../data/restaurantsData';
import { reviews } from '../data/reviewsData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WeatherCard } from '../components/WeatherCard';
import { MapCard } from '../components/MapCard';
import { HotelCard } from '../components/HotelCard';
import { RestaurantCard } from '../components/RestaurantCard';
import { Timeline } from '../components/Timeline';
import { Gallery } from '../components/Gallery';
import { ReviewCard } from '../components/ReviewCard';
import { useWishlist } from '../context/WishlistContext';
import { HiStar, HiHeart, HiOutlineHeart, HiOutlineSun, HiOutlineCalendar, HiOutlineSparkles, HiOutlineCheckCircle } from 'react-icons/hi2';

export const DestinationDetails = () => {
  const { id } = useParams();
  const dest = destinations.find(d => d.id === id) || destinations[0];
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(dest.id);

  const destHotels = hotels.filter(h => h.destinationId === dest.id);
  const destRestaurants = restaurants.filter(r => r.destinationId === dest.id);

  return (
    <div className="space-y-12 pb-20">
      
      {/* Banner Section */}
      <div className="relative h-[60vh] w-full bg-slate-900">
        <img
          src={dest.bannerImage}
          alt={dest.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-black/30" />

        <div className="absolute top-6 left-4 sm:left-8 right-4 sm:right-8 flex items-center justify-between z-10">
          <Breadcrumbs items={[{ label: 'Destinations', path: '/destinations' }, { label: dest.name }]} />
          <button
            onClick={() => toggleWishlist(dest)}
            className="p-3 rounded-2xl glass-panel text-white hover:scale-110 active:scale-95 transition"
          >
            {saved ? <HiHeart className="w-6 h-6 text-rose-500" /> : <HiOutlineHeart className="w-6 h-6 text-white" />}
          </button>
        </div>

        <div className="absolute bottom-8 left-4 sm:left-8 right-4 sm:right-8 max-w-4xl space-y-3 z-10 text-white">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-xl bg-blue-600 font-bold text-xs">
              📍 {dest.state}
            </span>
            <span className="flex items-center gap-1 bg-amber-500 text-slate-950 font-bold px-2.5 py-1 rounded-xl text-xs">
              <HiStar className="w-4 h-4 fill-slate-950" />
              <span>{dest.rating} ({dest.reviewsCount} reviews)</span>
            </span>
            <span className={`px-3 py-1 rounded-xl text-xs font-bold ${dest.crowdBadgeColor}`}>
              {dest.crowdLevel} Crowd
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black">{dest.name}</h1>
          <p className="text-sm sm:text-base text-slate-300 font-light max-w-2xl">{dest.title}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <WeatherCard destinationName={dest.name} temp={dest.weather} />
          
          <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-teal-500 uppercase tracking-wider">Best Time To Visit</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <HiOutlineCalendar className="w-6 h-6 text-teal-500" />
              <span>{dest.bestTime}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Pleasant temperatures ideal for temple darshan & sightseeing.</p>
          </div>

          <div className="glass-card rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">Daily Budget Estimate</span>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {dest.budgetRange}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Includes stay, pure veg food, and local e-rickshaw travel.</p>
          </div>
        </div>

        {/* Description & Attractions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 rounded-3xl space-y-3">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">About {dest.name}</h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {dest.description}
              </p>
            </div>

            {/* Popular Attractions */}
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Top Key Attractions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {dest.attractions.map((attr, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1 shadow-sm">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{attr.name}</h4>
                      <span className="text-xs font-bold text-amber-500">★ {attr.rating}</span>
                    </div>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">{attr.type}</p>
                    <p className="text-[11px] text-slate-400">Recommended Time: {attr.timeNeeded}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Suggested Itinerary */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Suggested Day-wise Itinerary</h2>
                <Link to="/ai-planner" className="text-xs font-bold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                  <HiOutlineSparkles className="w-4 h-4 text-amber-500" />
                  Customize with AI →
                </Link>
              </div>
              <Timeline items={dest.suggestedItinerary} />
            </div>

          </div>

          {/* Sidebar Map & Tips */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Interactive Map</h3>
              <MapCard center={dest.coords} zoom={13} markers={[{ title: dest.name, coords: dest.coords, description: dest.title }]} />
            </div>

            {/* Travel Tips */}
            <div className="glass-card p-6 rounded-3xl space-y-4 border border-amber-500/30 bg-amber-500/5">
              <h3 className="font-bold text-amber-700 dark:text-amber-300 text-base flex items-center gap-2">
                💡 Local Travel Tips
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300">
                {dest.travelTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Nearby Hotels & Food */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Recommended Stays in {dest.name}</h2>
            {destHotels.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {destHotels.map(h => <HotelCard key={h.id} hotel={h} />)}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Explore full stays directory in Stay Explorer page.</p>
            )}
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Must-Try Food & Restaurants</h2>
            {destRestaurants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {destRestaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">Check Food Explorer for pure veg and local specialties.</p>
            )}
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Photo Gallery</h2>
          <Gallery images={dest.gallery} />
        </div>

      </div>

    </div>
  );
};
