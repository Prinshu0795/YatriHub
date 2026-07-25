import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { useTheme } from '../context/ThemeContext';

export const SettingsPage = () => {
  const { isDark, toggleTheme } = useTheme();
  const [currency, setCurrency] = useState('INR');
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumbs items={[{ label: 'Settings' }]} />

      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Account & App Settings</h1>

      <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-6">
        
        {/* Theme Settings */}
        <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Appearance Theme</h4>
            <p className="text-xs text-slate-500">Switch between Light and Dark mode UI</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow"
          >
            {isDark ? 'Switch to Light' : 'Switch to Dark'}
          </button>
        </div>

        {/* Preferred Currency */}
        <div className="flex items-center justify-between py-2 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Preferred Currency</h4>
            <p className="text-xs text-slate-500">Display fares and prices in your preferred currency</p>
          </div>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
          >
            <option value="INR">₹ INR (Indian Rupee)</option>
            <option value="USD">$ USD (US Dollar)</option>
            <option value="EUR">€ EUR (Euro)</option>
          </select>
        </div>

        {/* SOS Emergency Notification Toggle */}
        <div className="flex items-center justify-between py-2">
          <div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Temple Crowd & SOS Alerts</h4>
            <p className="text-xs text-slate-500">Receive real-time push alerts for heavy temple darshan queues</p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-blue-600 cursor-pointer"
          />
        </div>

      </div>
    </div>
  );
};
