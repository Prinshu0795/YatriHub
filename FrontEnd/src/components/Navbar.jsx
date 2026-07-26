import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import { 
  HiOutlineSun, 
  HiOutlineMoon, 
  HiOutlineHeart, 
  HiOutlineUser, 
  HiOutlineBars3, 
  HiOutlineXMark,
  HiOutlineSparkles,
  HiOutlineExclamationTriangle,
  HiOutlineCalculator,
  HiChevronDown,
  HiOutlineMap,
  HiOutlineBuildingStorefront,
  HiOutlineBuildingLibrary,
  HiOutlineUserGroup,
  HiOutlineShieldExclamation,
  HiOutlineStar,
  HiOutlineChatBubbleLeftRight,
  HiOutlineDocumentText
} from 'react-icons/hi2';
import { TbCompass, TbBuildingChurch } from 'react-icons/tb';

export const Navbar = () => {
  const { isDark = false, toggleTheme = () => {} } = useTheme() || {};
  const { wishlist = [] } = useWishlist() || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const location = useLocation();

  // Ultra-clean 4 core top navbar links for max breathing room
  const primaryLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'AI Planner', path: '/ai-planner', icon: <HiOutlineSparkles className="text-amber-500 animate-pulse" /> },
    { name: 'Fair Fares', path: '/fare-checker', icon: <HiOutlineCalculator className="text-emerald-500" /> },
  ];

  // Secondary tools inside sleek "More Tools" dropdown
  const secondaryLinks = [
    { name: 'Temple Guide & Timings', path: '/temple-guide', icon: <TbBuildingChurch className="text-amber-500" /> },
    { name: 'Emergency SOS & Safety', path: '/emergency', icon: <HiOutlineExclamationTriangle className="text-rose-500" /> },
    { name: 'Smart Route Maps', path: '/route-planner', icon: <HiOutlineMap className="text-blue-500" /> },
    { name: 'Food & Pure Veg', path: '/food', icon: <HiOutlineBuildingStorefront className="text-emerald-500" /> },
    { name: 'Hotels & Stays', path: '/hotels', icon: <HiOutlineBuildingLibrary className="text-purple-500" /> },
    { name: 'Verified Local Guides', path: '/guides', icon: <HiOutlineUserGroup className="text-indigo-500" /> },
    { name: 'Parking Slot Finder', path: '/parking', icon: <HiOutlineMap className="text-teal-500" /> },
    { name: 'Clean Restrooms', path: '/washrooms', icon: <HiOutlineShieldExclamation className="text-cyan-500" /> },
    { name: 'Scam Alerts Hub', path: '/scam-alerts', icon: <HiOutlineExclamationTriangle className="text-rose-500" /> },
    { name: 'Traveler Stories', path: '/reviews', icon: <HiOutlineStar className="text-amber-500" /> },
    { name: 'Travel Journal', path: '/travel-journal', icon: <HiOutlineDocumentText className="text-blue-400" /> },
    { name: 'Contact & Support', path: '/contact', icon: <HiOutlineChatBubbleLeftRight className="text-slate-400" /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-200/50 dark:border-slate-800/50 transition-all duration-300">
      <div className="w-full px-6 sm:px-10 lg:px-12 xl:px-16">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Tagline */}
          <Link to="/" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-tr from-blue-600 via-teal-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300">
              <TbCompass className="w-6 h-6 sm:w-7 sm:h-7 animate-spin-slow" />
            </div>
            <div>
              <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-blue-600 via-teal-600 to-amber-500 bg-clip-text text-transparent tracking-tight">
                YatriHub
              </span>
              <p className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400 -mt-1 tracking-widest uppercase">
                Travel Smart • Pay Fair • Stay Safe
              </p>
            </div>
          </Link>

          {/* Ultra-Spacious Desktop Navigation (4 Core Links + 1 Dropdown) */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-12">
            {primaryLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-5 py-3 rounded-2xl text-base sm:text-lg font-extrabold transition-all duration-200 flex items-center gap-2.5 ${
                  isActive(link.path)
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 shadow-sm border border-blue-500/20'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}

            {/* More Tools Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreDropdownOpen(prev => !prev)}
                className="px-5 py-3 rounded-2xl text-base sm:text-lg font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center gap-2 cursor-pointer"
              >
                <span>More Tools</span>
                <HiChevronDown className={`w-5 h-5 transition-transform duration-300 ${moreDropdownOpen ? 'rotate-180 text-blue-600' : ''}`} />
              </button>

              {moreDropdownOpen && (
                <div className="absolute right-0 mt-4 w-72 glass-card rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-1 animate-scaleUp z-50">
                  <div className="px-3 py-2 text-xs font-black uppercase tracking-wider text-slate-400">
                    All Travel Services
                  </div>
                  {secondaryLinks.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMoreDropdownOpen(false)}
                      className="flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition"
                    >
                      <span className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                        {item.icon}
                      </span>
                      <span>{item.name}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

          </nav>

          {/* Right Action Controls with Generous Gap */}
          <div className="hidden sm:flex items-center gap-6">
            
            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-3.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Saved Wishlist"
            >
              <HiOutlineHeart className="w-7 h-7 text-rose-500" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-3.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <HiOutlineSun className="w-7 h-7 text-amber-400" />
              ) : (
                <HiOutlineMoon className="w-7 h-7 text-slate-700" />
              )}
            </button>

            {/* User Profile Direct Link */}
            <Link
              to="/profile"
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 hover:from-blue-700 hover:to-amber-600 text-white font-black text-sm shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <HiOutlineUser className="w-5 h-5" />
              <span>My Account</span>
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200"
            >
              {isDark ? <HiOutlineSun className="w-5 h-5 text-amber-400" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <HiOutlineXMark className="w-7 h-7" /> : <HiOutlineBars3 className="w-7 h-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-slate-200 dark:border-slate-800 px-6 pt-3 pb-8 space-y-3 max-h-[80vh] overflow-y-auto animate-fadeIn">
          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-2">Main Navigation</p>
          {primaryLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-bold transition-colors ${
                isActive(link.path)
                  ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest px-2 pt-4 border-t border-slate-200 dark:border-slate-800">
            More Tools & Services
          </p>
          {secondaryLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {link.icon}
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <Link
              to="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-xs"
            >
              <HiOutlineHeart className="w-5 h-5 text-rose-500" />
              Wishlist ({wishlist.length})
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="px-5 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow"
            >
              My Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
