import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingAIChatButton } from './components/AIChatModal';
import { Toast } from './components/Toast';
import { AuthModal } from './components/AuthModal';

import { Home } from './pages/Home';
import { Destinations } from './pages/Destinations';
import { DestinationDetails } from './pages/DestinationDetails';
import { AITripPlanner } from './pages/AITripPlanner';
import { SmartRoutePlanner } from './pages/SmartRoutePlanner';
import { FareChecker } from './pages/FareChecker';
import { TempleGuide } from './pages/TempleGuide';
import { FoodExplorer } from './pages/FoodExplorer';
import { HotelExplorer } from './pages/HotelExplorer';
import { EmergencySOS } from './pages/EmergencySOS';
import { ParkingFinder } from './pages/ParkingFinder';
import { WashroomFinder } from './pages/WashroomFinder';
import { ScamAlerts } from './pages/ScamAlerts';
import { LocalGuides } from './pages/LocalGuides';
import { ReviewsCommunity } from './pages/ReviewsCommunity';
import { ProfileDashboard } from './pages/ProfileDashboard';
import { SettingsPage } from './pages/SettingsPage';
import { WishlistPage } from './pages/WishlistPage';
import { TravelJournalPage } from './pages/TravelJournalPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Auto Scroll To Top on Route Change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Global Notification Toast Renderer for Auth
const AuthToast = () => {
  const { authNotification } = useAuth();
  if (!authNotification) return null;
  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-xs shadow-2xl animate-bounce">
      {authNotification}
    </div>
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <WishlistProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col justify-between bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 selection:bg-blue-500 selection:text-white">
              
              <Navbar />

              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/destinations" element={<Destinations />} />
                  <Route path="/destinations/:id" element={<DestinationDetails />} />
                  <Route path="/ai-planner" element={<AITripPlanner />} />
                  <Route path="/route-planner" element={<SmartRoutePlanner />} />
                  <Route path="/fare-checker" element={<FareChecker />} />
                  <Route path="/temple-guide" element={<TempleGuide />} />
                  <Route path="/food" element={<FoodExplorer />} />
                  <Route path="/hotels" element={<HotelExplorer />} />
                  <Route path="/emergency" element={<EmergencySOS />} />
                  <Route path="/parking" element={<ParkingFinder />} />
                  <Route path="/washrooms" element={<WashroomFinder />} />
                  <Route path="/scam-alerts" element={<ScamAlerts />} />
                  <Route path="/guides" element={<LocalGuides />} />
                  <Route path="/reviews" element={<ReviewsCommunity />} />
                  <Route path="/profile" element={<ProfileDashboard />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/wishlist" element={<WishlistPage />} />
                  <Route path="/travel-journal" element={<TravelJournalPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </main>

              <FloatingAIChatButton />
              <AuthToast />
              <Toast />
              <AuthModal />
              <Footer />

            </div>
          </BrowserRouter>
        </WishlistProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
