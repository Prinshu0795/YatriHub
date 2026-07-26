import React, { useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Timeline } from '../components/Timeline';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { 
  HiOutlineSparkles, 
  HiOutlineCalendar, 
  HiOutlineCurrencyRupee, 
  HiOutlineUserGroup, 
  HiOutlineCheck,
  HiOutlineArrowPath
} from 'react-icons/hi2';

export const AITripPlanner = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: 'Mathura & Vrindavan',
    budget: 2500,
    days: 3,
    travelType: 'Family',
    ageGroup: '25-45',
    foodPref: 'Pure Veg',
    interests: ['Temples', 'Heritage', 'Food Tour'],
    transport: 'E-Rickshaw & Auto'
  });

  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const interestOptions = ['Temples', 'Heritage', 'Shopping', 'Nature', 'Photography', 'Food Tour', 'Aarti & Ghats'];

  const toggleInterest = (item) => {
    if (formData.interests.includes(item)) {
      setFormData({ ...formData, interests: formData.interests.filter(i => i !== item) });
    } else {
      setFormData({ ...formData, interests: [...formData.interests, item] });
    }
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setGeneratedPlan({
        title: `AI Personalized ${formData.days}-Day ${formData.travelType} Itinerary for ${formData.destination}`,
        estimatedCost: formData.budget * formData.days,
        dayWise: [
          { day: 1, title: "Sacred Arrival & Darshan", plan: `Morning arrival in ${formData.destination} -> Check-in -> Early afternoon temple darshan -> Evening Aarti at main river ghat.` },
          { day: 2, title: "Heritage Walk & Culinary Tour", plan: `5:30 AM morning prayer -> Guided walk through old bazaar -> Enjoy authentic ${formData.foodPref} lunch -> Evening light show.` },
          { day: 3, title: "Spiritual Parikrama & Souvenirs", plan: `Morning sacred Parikrama via ${formData.transport} -> Local handicraft shopping -> Prasadam tasting & Departure.` }
        ],
        budgetsData: [
          { name: 'Accommodation', value: Math.round(formData.budget * formData.days * 0.45) },
          { name: 'Food & Sweets', value: Math.round(formData.budget * formData.days * 0.25) },
          { name: 'Local Travel', value: Math.round(formData.budget * formData.days * 0.15) },
          { name: 'Shopping & Pujas', value: Math.round(formData.budget * formData.days * 0.15) }
        ]
      });
      setIsGenerating(false);
      setStep(4); // Show Plan
    }, 1500);
  };

  const COLORS = ['#2563EB', '#14B8A6', '#F59E0B', '#EC4899'];

  return (
    <div className="max-w-5xl mx-auto px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20 space-y-12">
      
      <Breadcrumbs items={[{ label: 'AI Trip Planner' }]} />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-extrabold text-xs">
          <HiOutlineSparkles className="w-4 h-4" /> AI Powered Travel Engine
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
          Build Your Smart Custom Itinerary
        </h1>
        <p className="text-xs sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
          Answer a few quick questions and let YatriHub AI curate a personalized day-wise schedule with budget breakdown.
        </p>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center justify-center gap-2 max-w-md mx-auto">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 rounded-full transition-all duration-500 ${
              step >= s ? 'bg-gradient-to-r from-blue-600 to-teal-500' : 'bg-slate-200 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>

      {/* STEP FORM CONTAINER */}
      {step < 4 && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 space-y-8 animate-fadeIn">
          
          {/* Step 1: Destination & Duration */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center text-sm font-bold">1</span>
                <span>Destination & Duration</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Select Destination</label>
                  <select
                    value={formData.destination}
                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                    className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium text-slate-800 dark:text-slate-100"
                  >
                    <option value="Mathura & Vrindavan">Mathura & Vrindavan</option>
                    <option value="Varanasi (Kashi)">Varanasi (Kashi)</option>
                    <option value="Ayodhya Dham">Ayodhya Dham</option>
                    <option value="Jaipur">Jaipur</option>
                    <option value="Goa">Goa</option>
                    <option value="Agra">Agra</option>
                    <option value="Haridwar & Rishikesh">Haridwar & Rishikesh</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Travel Days ({formData.days} Days)
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="7"
                    value={formData.days}
                    onChange={(e) => setFormData({ ...formData, days: Number(e.target.value) })}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-slate-400 mt-1">
                    <span>1 Day Express</span>
                    <span>3 Days</span>
                    <span>7 Days Full</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm transition"
                >
                  Continue to Step 2 →
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Budget & Group */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center text-sm font-bold">2</span>
                <span>Budget & Travel Style</span>
              </h2>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-2">
                    <span className="text-slate-700 dark:text-slate-300">Daily Budget Per Person</span>
                    <span className="text-blue-600 dark:text-blue-400">₹{formData.budget} / day</span>
                  </div>
                  <input
                    type="range"
                    min="800"
                    max="10000"
                    step="200"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: Number(e.target.value) })}
                    className="w-full accent-teal-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                    <span>₹800 (Budget)</span>
                    <span>₹4,000 (Comfort)</span>
                    <span>₹10,000 (Luxury)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Travel Group</label>
                    <select
                      value={formData.travelType}
                      onChange={(e) => setFormData({ ...formData, travelType: e.target.value })}
                      className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium"
                    >
                      <option value="Solo Traveler">Solo Traveler</option>
                      <option value="Family with Kids">Family with Kids</option>
                      <option value="Senior Citizens">Senior Citizens Group</option>
                      <option value="Friends / Youth">Friends / Youth</option>
                      <option value="Couple">Couple</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Food Preference</label>
                    <select
                      value={formData.foodPref}
                      onChange={(e) => setFormData({ ...formData, foodPref: e.target.value })}
                      className="w-full p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-medium"
                    >
                      <option value="Pure Veg">Pure Veg (100% Sattvik)</option>
                      <option value="Jain Special">Jain Special (No Onion/Garlic)</option>
                      <option value="Street Food Lover">Street Food Lover</option>
                      <option value="Multi-Cuisine">Multi-Cuisine</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
                >
                  Continue to Step 3 →
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Interests & Transport */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center text-sm font-bold">3</span>
                <span>Interests & Local Transport</span>
              </h2>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">
                  Select Your Trip Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {interestOptions.map((item) => {
                    const selected = formData.interests.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleInterest(item)}
                        className={`px-4 py-2 rounded-2xl text-xs font-semibold transition ${
                          selected
                            ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white shadow-md'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '}
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-2xl bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-sm"
                >
                  ← Back
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 text-white font-black text-sm shadow-xl hover:scale-105 transition duration-300 flex items-center gap-2"
                >
                  {isGenerating ? (
                    <>
                      <HiOutlineArrowPath className="w-5 h-5 animate-spin" />
                      <span>Generating AI Plan...</span>
                    </>
                  ) : (
                    <>
                      <HiOutlineSparkles className="w-5 h-5" />
                      <span>Generate My Trip Plan</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

        </div>
      )}

      {/* GENERATED ITINERARY CARD RESULT */}
      {step === 4 && generatedPlan && (
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 space-y-8 animate-scaleUp">
          
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-200/80 dark:border-slate-800">
            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-extrabold text-xs uppercase">
                ✓ Custom AI Itinerary Ready
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-2">
                {generatedPlan.title}
              </h2>
            </div>
            <button
              onClick={() => setStep(1)}
              className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200"
            >
              🔄 Edit Inputs
            </button>
          </div>

          {/* Grid Layout: Itinerary Timeline & Budget Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Timeline Column */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Day-by-Day Travel Schedule</h3>
              <Timeline items={generatedPlan.dayWise} />
            </div>

            {/* Recharts Budget Breakdown */}
            <div className="glass-card p-6 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-base">Estimated Cost Allocation</h4>
                <p className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">
                  ₹{generatedPlan.estimatedCost.toLocaleString()} <span className="text-xs font-normal text-slate-400">Total Est.</span>
                </p>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={generatedPlan.budgetsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {generatedPlan.budgetsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => `₹${val}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <button className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow transition">
                💾 Save Itinerary to Profile
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
