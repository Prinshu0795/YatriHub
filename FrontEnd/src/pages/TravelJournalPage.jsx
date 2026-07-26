import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const TravelJournalPage = () => {
  const [entries, setEntries] = useState([
    {
      id: 1,
      title: 'Sunrise Yamuna Aarti at Vishram Ghat',
      city: 'Mathura',
      date: '12 Jan 2026',
      notes: 'Hired a wooden rowboat early at 6 AM. The morning breeze and sound of bells was magical. Bought famous Mathura Peda from Shankar Mithai afterwards.',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80'
    }
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const handleAddMemory = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newEntry = {
      id: Date.now(),
      title: newTitle,
      city: 'Vrindavan',
      date: new Date().toLocaleDateString(),
      notes: newNotes,
      image: 'https://images.unsplash.com/photo-1627894069584-c8c3683f2a87?auto=format&fit=crop&w=600&q=80'
    };
    setEntries([newEntry, ...entries]);
    setNewTitle('');
    setNewNotes('');
  };

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      <Breadcrumbs items={[{ label: 'Travel Journal' }]} />

      <div className="space-y-2">
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">Digital Travel Memory Journal</h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">Log your trip memories, sacred milestones, and travel notes.</p>
      </div>

      {/* Memory Input Form */}
      <form onSubmit={handleAddMemory} className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">✏️ Add New Memory Log</h3>
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Memory Title (e.g. Prem Mandir Light Show)"
          className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium"
        />
        <textarea
          value={newNotes}
          onChange={(e) => setNewNotes(e.target.value)}
          rows="3"
          placeholder="Write your notes & feelings..."
          className="w-full p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium"
        />
        <button type="submit" className="px-6 py-2.5 rounded-2xl bg-blue-600 text-white font-bold text-xs shadow">
          Save Memory Log
        </button>
      </form>

      {/* Memory Feed */}
      <div className="space-y-6">
        {entries.map((entry) => (
          <div key={entry.id} className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row gap-6">
            <img src={entry.image} alt={entry.title} className="w-full md:w-48 h-36 object-cover rounded-2xl shrink-0" />
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-600">📍 {entry.city} • {entry.date}</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{entry.title}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{entry.notes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
