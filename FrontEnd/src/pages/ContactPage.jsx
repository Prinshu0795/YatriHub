import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQ } from '../components/FAQ';
import { HiOutlineEnvelope, HiOutlinePhone, HiOutlineMapPin } from 'react-icons/hi2';

export const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const faqList = [
    { q: 'Is YatriHub completely free for tourists?', a: 'Yes! All features including AI Trip Planner, Fair Fare Checker, and Temple Guides are 100% free to use.' },
    { q: 'How is the Fair Fare rate calculated?', a: 'Fares are calculated using standard state transport regulatory guidelines, distance matrices, and local commuter verification.' },
    { q: 'How does the Emergency SOS trigger work?', a: 'Pressing the SOS button instantly calculates your GPS coordinates and launches direct dials to emergency control rooms.' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Contact Us' }]} />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Get in Touch with YatriHub</h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">We are here 24/7 to assist pilgrims and modern travelers across India.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Send Us a Message</h3>
          <input type="text" required placeholder="Full Name" className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium" />
          <input type="email" required placeholder="Email Address" className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium" />
          <textarea rows="4" required placeholder="How can we help your trip?" className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium" />
          <button type="submit" className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold text-xs shadow">
            {submitted ? 'Message Sent Successfully! ✓' : 'Send Message'}
          </button>
        </form>

        {/* Contact Details */}
        <div className="space-y-6">
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Contact Channels</h3>
            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
              <p className="flex items-center gap-3"><HiOutlineEnvelope className="w-5 h-5 text-blue-500" /> support@yatrihub.in</p>
              <p className="flex items-center gap-3"><HiOutlinePhone className="w-5 h-5 text-teal-500" /> +91 (800) 123-YATRI (92874)</p>
              <p className="flex items-center gap-3"><HiOutlineMapPin className="w-5 h-5 text-rose-500" /> YatriHub HQ, Civil Lines, Mathura, UP 281001</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Frequently Asked Questions</h3>
            <FAQ items={faqList} />
          </div>
        </div>

      </div>
    </div>
  );
};
