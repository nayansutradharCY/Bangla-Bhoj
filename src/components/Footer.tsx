import React from 'react';
import { RESTAURANT_INFO } from '../data/restaurant';

export const Footer: React.FC = () => {
  return (
    <footer className="h-24 bg-white border-t border-gray-100 px-6 sm:px-10 flex items-center justify-between z-40 relative">
      <div className="flex gap-6 sm:gap-12">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#EA580C]">Our Rating</span>
          <div className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-black text-[#1E1E1E]">{RESTAURANT_INFO.rating}</span>
            <span className="text-xs sm:text-sm text-gray-400">{RESTAURANT_INFO.reviewCount} Reviews</span>
          </div>
        </div>
        <div className="flex flex-col hidden sm:flex">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#EA580C]">Location</span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#1E1E1E]">Banamalipur, Agartala</span>
          </div>
        </div>
        <div className="flex flex-col hidden md:flex">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#EA580C]">Hours</span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#1E1E1E]">11:00 AM — 11:00 PM</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 sm:gap-8">
        <div className="flex items-center gap-3 grayscale opacity-60 hidden sm:flex">
          <span className="text-xs font-bold uppercase tracking-wider text-gray-600">Google Verified</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase text-gray-500">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span>Open Now</span>
        </div>
      </div>
    </footer>
  );
};

