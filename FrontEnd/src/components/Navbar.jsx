import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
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
  HiOutlineArrowLeftOnRectangle,
  HiOutlineBookmark,
  HiOutlineBookOpen
} from 'react-icons/hi2';
import { TbCompass } from 'react-icons/tb';

export const Navbar = () => {
  const { isDark = false, toggleTheme = () => {} } = useTheme() || {};
  const { wishlist = [] } = useWishlist() || {};
  const { user = null, isLoggedIn = false, openAuthModal = () => {}, logout = () => {} } = useAuth() || {};
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'AI Planner', path: '/ai-planner', icon: <HiOutlineSparkles className="text-amber-500 animate-pulse" /> },
    { name: 'Route Planner', path: '/route-planner' },
    { name: 'Fare Checker', path: '/fare-checker', icon: <HiOutlineCalculator className="text-emerald-500" /> },
    { name: 'Temple Guide', path: '/temple-guide' },
    { name: 'Safety & SOS', path: '/emergency', icon: <HiOutlineExclamationTriangle className="text-rose-500" /> },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-slate-200/60 dark:border-slate-800/60 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Tagline */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 via-teal-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 group-hover:scale-105 transition-transform duration-300">
              <TbCompass className="w-7 h-7 animate-spin-slow" />
            </div>
            <div>
              <span className="text-2xl font-black bg-gradient-to-r from-blue-600 via-teal-600 to-amber-500 bg-clip-text text-transparent tracking-tight">
                YatriHub
              </span>
              <p className="text-[10px] font-bold text-slate-500 dark:text-slate-400 -mt-1 tracking-widest uppercase">
                Travel Smart • Pay Fair • Stay Safe
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-2xl text-xs xl:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                  isActive(link.path)
                    ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-bold shadow-sm border border-blue-500/20'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-blue-600 dark:hover:text-blue-400'
                }`}
              >
                {link.icon}
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Wishlist Link */}
            <Link
              to="/wishlist"
              className="relative p-2.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Saved Wishlist"
            >
              <HiOutlineHeart className="w-6 h-6 text-rose-500" />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md animate-bounce">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDark ? (
                <HiOutlineSun className="w-6 h-6 text-amber-400" />
              ) : (
                <HiOutlineMoon className="w-6 h-6 text-slate-700" />
              )}
            </button>

            {/* User Auth Profile / Login Button */}
            {isLoggedIn && user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow transition"
                >
                  <img src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"} alt={user.name} className="w-8 h-8 rounded-xl object-cover" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white max-w-[100px] truncate">
                    {user.name}
                  </span>
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-52 glass-card rounded-2xl p-2 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-1 animate-scaleUp z-50">
                    <div className="p-3 border-b border-slate-200/60 dark:border-slate-800 space-y-0.5">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{user.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <HiOutlineUser className="w-4 h-4 text-blue-500" /> My Account
                    </Link>

                    <Link
                      to="/wishlist"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <HiOutlineBookmark className="w-4 h-4 text-rose-500" /> Saved Wishlist ({wishlist.length})
                    </Link>

                    <Link
                      to="/travel-journal"
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                    >
                      <HiOutlineBookOpen className="w-4 h-4 text-teal-500" /> Travel Journal
                    </Link>

                    <button
                      onClick={() => { logout(); setUserDropdownOpen(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-500/10 text-left"
                    >
                      <HiOutlineArrowLeftOnRectangle className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => openAuthModal('login')}
                className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 hover:from-blue-700 hover:to-amber-600 text-white font-extrabold text-xs shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <HiOutlineUser className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}

          </div>

          {/* Mobile Drawer Toggle */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200"
            >
              {isDark ? <HiOutlineSun className="w-5 h-5 text-amber-400" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <HiOutlineXMark className="w-7 h-7" /> : <HiOutlineBars3 className="w-7 h-7" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-2 animate-fadeIn">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                isActive(link.path)
                  ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400 font-bold'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            {isLoggedIn ? (
              <button
                onClick={() => { logout(); setMobileMenuOpen(false); }}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs"
              >
                Sign Out ({user?.name})
              </button>
            ) : (
              <button
                onClick={() => { openAuthModal('login'); setMobileMenuOpen(false); }}
                className="px-5 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow"
              >
                Sign In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
