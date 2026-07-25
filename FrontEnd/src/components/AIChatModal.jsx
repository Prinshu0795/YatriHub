import React, { useState, useRef, useEffect } from 'react';
import { 
  HiOutlineSparkles, 
  HiOutlineXMark, 
  HiOutlinePaperAirplane, 
  HiOutlineMicrophone, 
  HiOutlineTrash,
  HiOutlineCheck
} from 'react-icons/hi2';

export const AIChatModal = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Radhe Radhe! 👋 I am your YatriHub AI Travel Assistant. How can I assist your journey today?',
      timestamp: 'Just now'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const chatEndRef = useRef(null);

  const suggestedPrompts = [
    "Best time for Banke Bihari darshan in Vrindavan?",
    "What is fair auto fare from Agra Cantt to Taj Mahal?",
    "Suggest a 2-day budget itinerary for Varanasi under ₹3000",
    "Where to find pure Jain food near Shri Krishna Janmabhoomi?"
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (textToSend) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Simulate smart response engine
    setTimeout(() => {
      let reply = "I can definitely help with that! Based on real-time crowds and local data, I recommend visiting early morning around 6:30 AM to avoid rush queues.";
      
      const lower = text.toLowerCase();
      if (lower.includes('vrindavan') || lower.includes('bihari')) {
        reply = "For Banke Bihari Temple, morning darshan is 07:45 AM - 12:00 PM and evening is 04:30 PM - 09:30 PM. Peak crowd is between 10 AM - 11:30 AM. Auto fare from Vrindavan station is ₹30-50 per seat.";
      } else if (lower.includes('agra') || lower.includes('taj')) {
        reply = "Prepaid auto fare from Agra Cantt Station to Taj Mahal East Gate is ₹150-₹180. Do not pay more than ₹200. Taj Mahal is closed on Fridays!";
      } else if (lower.includes('varanasi') || lower.includes('kashi')) {
        reply = "For Varanasi, start with 5:30 AM Ganga boat sunrise tour, followed by Kashi Vishwanath Sugam Darshan, and secure a seat by 5:30 PM at Dashashwamedh Ghat for Ganga Aarti.";
      } else if (lower.includes('jain') || lower.includes('food')) {
        reply = "In Mathura/Vrindavan, ISKCON Govinda's and Shankar Mithai offer 100% pure Sattvik and Jain-friendly dining options with no onion/garlic.";
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1200);
  };

  const handleVoiceToggle = () => {
    setIsListening(prev => !prev);
    if (!isListening) {
      setTimeout(() => {
        setInputText("Show me popular temples in Ayodhya");
        setIsListening(false);
      }, 2500);
    }
  };

  return (
    <div className="fixed bottom-24 right-4 sm:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[620px] h-[80vh] glass-card rounded-3xl shadow-2xl flex flex-col border border-blue-500/20 dark:border-blue-400/20 overflow-hidden animate-scaleUp">
      
      {/* Chat Header */}
      <div className="p-4 bg-gradient-to-r from-blue-600 via-teal-500 to-amber-500 text-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
            <HiOutlineSparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-sm leading-tight">YatriHub AI Assistant</h3>
            <p className="text-[11px] text-blue-100 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" /> Online • Travel Copilot
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setMessages([messages[0]])}
            className="p-2 rounded-xl hover:bg-white/20 text-white transition"
            title="Clear Chat History"
          >
            <HiOutlineTrash className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/20 text-white transition"
          >
            <HiOutlineXMark className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Body */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[82%] p-3.5 rounded-2xl leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-br-none shadow-md'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-bl-none border border-slate-200 dark:border-slate-700'
              }`}
            >
              <p>{msg.text}</p>
              <span className={`block text-[10px] mt-1 text-right ${msg.sender === 'user' ? 'text-blue-100' : 'text-slate-400'}`}>
                {msg.timestamp}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="p-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" />
              <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-xs ml-1 font-medium">AI is thinking...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Quick Chips */}
      <div className="px-4 py-2 bg-slate-50/80 dark:bg-slate-900/80 border-t border-slate-200 dark:border-slate-800 flex gap-2 overflow-x-auto no-scrollbar">
        {suggestedPrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(prompt)}
            className="whitespace-nowrap px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] text-slate-700 dark:text-slate-300 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition"
          >
            💡 {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
        <button
          onClick={handleVoiceToggle}
          className={`p-2.5 rounded-xl transition ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
          }`}
          title="Voice Search"
        >
          <HiOutlineMicrophone className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isListening ? "Listening to your voice..." : "Ask AI about trips, fares, temples..."}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          onClick={() => handleSend()}
          className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 hover:from-blue-700 hover:to-teal-600 text-white shadow transition"
        >
          <HiOutlinePaperAirplane className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};

export const FloatingAIChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 p-4 rounded-3xl bg-gradient-to-tr from-blue-600 via-teal-500 to-amber-500 text-white shadow-2xl shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-2 group"
      >
        <HiOutlineSparkles className="w-7 h-7 animate-bounce" />
        <span className="hidden sm:inline font-bold text-sm tracking-wide group-hover:inline transition-all">
          Ask Yatri AI
        </span>
      </button>

      <AIChatModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
};
