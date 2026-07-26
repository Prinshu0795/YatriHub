import React from 'react';
import { Link } from 'react-router-dom';
import { TbCompass } from 'react-icons/tb';
import { HiOutlineExclamationTriangle, HiOutlineShieldCheck, HiOutlineSparkles } from 'react-icons/hi2';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-16 border-t border-slate-800 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full px-6 sm:px-10 lg:px-12 relative z-10">
        
        {/* Emergency Alert Banner Ticker */}
        <div className="mb-16 p-6 rounded-3xl bg-gradient-to-r from-rose-900/40 via-amber-900/40 to-slate-900 border border-rose-500/30 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-rose-500/20 text-rose-400">
              <HiOutlineExclamationTriangle className="w-7 h-7 animate-pulse" />
            </div>
            <div>
              <p className="font-bold text-white text-base">Need Urgent Assistance while Traveling?</p>
              <p className="text-xs text-slate-400 mt-0.5">Access verified Tourist Police, Hospital Networks, and 1-tap SOS live location sharing.</p>
            </div>
          </div>
          <Link
            to="/emergency"
            className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs shadow-lg hover:shadow-rose-600/30 transition-all"
          >
            Emergency SOS Center →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-16 pb-16 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-400 flex items-center justify-center text-white shadow-md">
                <TbCompass className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold text-white">YatriHub</span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Travel Smart, Pay Fair, Stay Safe. Empowering Indian pilgrims and tourists with AI trip planning, anti-overcharging fare guides, temple darshan alerts, and 24/7 safety assistance.
            </p>
            <div className="flex items-center gap-3 pt-2 text-xs text-teal-400 font-medium">
              <span className="flex items-center gap-1"><HiOutlineShieldCheck className="w-4 h-4" /> 100% Fair Price Guarantee</span>
              <span>•</span>
              <span className="flex items-center gap-1"><HiOutlineSparkles className="w-4 h-4" /> Smart AI Navigation</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Explore & Plan</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/destinations" className="hover:text-teal-400 transition-colors">Popular Destinations</Link></li>
              <li><Link to="/ai-planner" className="hover:text-teal-400 transition-colors">AI Trip Planner</Link></li>
              <li><Link to="/route-planner" className="hover:text-teal-400 transition-colors">Smart Route Maps</Link></li>
              <li><Link to="/fare-checker" className="hover:text-teal-400 transition-colors">Fair Fare Checker</Link></li>
              <li><Link to="/temple-guide" className="hover:text-teal-400 transition-colors">Temple Darshan Guide</Link></li>
            </ul>
          </div>

          {/* Essential Travel Tools */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Traveler Tools</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><Link to="/food" className="hover:text-teal-400 transition-colors">Food & Pure Veg Guide</Link></li>
              <li><Link to="/hotels" className="hover:text-teal-400 transition-colors">Verified Stay Explorer</Link></li>
              <li><Link to="/parking" className="hover:text-teal-400 transition-colors">Parking Slot Finder</Link></li>
              <li><Link to="/washrooms" className="hover:text-teal-400 transition-colors">Clean Restrooms</Link></li>
              <li><Link to="/scam-alerts" className="hover:text-teal-400 transition-colors">Scam Alert Directory</Link></li>
              <li><Link to="/guides" className="hover:text-teal-400 transition-colors">Verified Local Guides</Link></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wider uppercase">Stay Updated</h4>
            <p className="text-xs text-slate-400 mb-3">Get real-time temple darshan alerts, festive crowd predictions, and fair fare charts.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('🎉 Subscribed! You will now receive live temple darshan alerts and fare updates.');
              }}
              className="space-y-2"
            >
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-extrabold text-xs shadow hover:opacity-90 transition cursor-pointer active:scale-95"
              >
                Subscribe Updates
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} YatriHub Inc. All rights reserved. Made with ❤️ for Smart Indian Travelers.</p>
          <div className="flex gap-6">
            <Link to="/settings" className="hover:text-slate-400">Privacy Policy</Link>
            <Link to="/settings" className="hover:text-slate-400">Terms of Service</Link>
            <Link to="/contact" className="hover:text-slate-400">Contact Support</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
